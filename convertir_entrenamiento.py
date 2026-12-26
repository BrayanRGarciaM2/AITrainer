#!/usr/bin/env python3
"""Valida un registro de Entrenador 365 y genera CSV + revisión para importación manual.

Solo usa archivos locales. No inicia sesión, no hace peticiones y no escribe en Sheets.
El JSON original es el registro autoritativo; el CSV es una vista tabular para revisar.
"""

from __future__ import annotations

import argparse
import copy
import csv
import datetime as dt
import io
import json
import math
import re
import sys
from pathlib import Path
from typing import Any

SINGLE_SCHEMA = "entrenador365.workout.v1"
BACKUP_SCHEMA = "entrenador365.backup.v1"
DATA_SCHEMA = "entrenador365.data.v1"
STORE_SCHEMA = "entrenador365.store.v2"
MAX_FILE_BYTES = 20 * 1024 * 1024
LOAD_TYPES = {
    "total": "Carga total",
    "perDumbbell": "Dos mancuernas (kg por cada una)",
    "single": "Una mancuerna",
    "bodyweight": "Peso corporal",
}
SIDES = {"Ambos", "Izquierdo", "Derecho"}
ID_RE = re.compile(r"^[A-Za-z0-9_.:-]{1,160}$")
COLUMNS = [
    "ID_entrenamiento", "Fecha", "Rutina", "Ejercicio", "Lado", "Serie",
    "Peso_kg", "Tipo_carga", "Unidad", "Cantidad", "RIR", "Observaciones",
    "ID_serie", "Libro_origen", "Plantilla_origen", "Version_plan",
]


class ValidationError(ValueError):
    """El archivo requiere revisión antes de poder convertirse."""


def fail(path: str, message: str) -> None:
    raise ValidationError(f"{path}: {message}")


def text(value: Any, path: str, maximum: int = 300, allow_empty: bool = False) -> str:
    if not isinstance(value, str):
        fail(path, "debe ser texto")
    if "\x00" in value or len(value) > maximum:
        fail(path, f"contiene caracteres nulos o supera {maximum} caracteres")
    if not allow_empty and not value.strip():
        fail(path, "no puede estar vacío")
    return value


def identifier(value: Any, path: str) -> str:
    result = text(value, path, 160)
    if not ID_RE.fullmatch(result):
        fail(path, "identificador no válido")
    return result


def number(value: Any, path: str, low: float, high: float, integer: bool = False) -> int | float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        fail(path, "debe ser un número finito; no se aceptan vacíos ni texto numérico")
    if isinstance(value, float) and not math.isfinite(value):
        fail(path, "debe ser un número finito; no se aceptan vacíos ni texto numérico")
    if value < low or value > high:
        fail(path, f"debe estar entre {low:g} y {high:g}")
    if integer and int(value) != value:
        fail(path, "debe ser un entero")
    return int(value) if integer or int(value) == value else value


def calendar_date(value: Any, path: str) -> str:
    result = text(value, path, 10)
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", result):
        fail(path, "usa el formato AAAA-MM-DD")
    try:
        parsed = dt.date.fromisoformat(result)
    except ValueError:
        fail(path, "la fecha no existe")
    if not 1900 <= parsed.year <= 2100:
        fail(path, "el año debe estar entre 1900 y 2100")
    return result


def timestamp(value: Any, path: str, optional: bool = True) -> str | None:
    if value is None and optional:
        return None
    result = text(value, path, 64)
    try:
        parsed = dt.datetime.fromisoformat(result.replace("Z", "+00:00"))
        if parsed.tzinfo is None or "T" not in result:
            raise ValueError()
    except ValueError:
        fail(path, "usa una fecha y hora ISO con zona horaria")
    return result


def canonical(value: Any) -> str:
    return json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def validate_workout(raw: Any, index: int) -> dict[str, Any]:
    root = f"entrenamiento[{index}]"
    if not isinstance(raw, dict):
        fail(root, "debe ser un objeto")
    value = copy.deepcopy(raw)
    identifier(value.get("id"), f"{root}.id")
    calendar_date(value.get("performedOn"), f"{root}.performedOn")
    text(value.get("routine"), f"{root}.routine", 200)
    source = value.get("source")
    if not isinstance(source, dict):
        fail(f"{root}.source", "falta el origen del plan")
    text(source.get("spreadsheetId"), f"{root}.source.spreadsheetId", 200)
    text(source.get("templateSessionId"), f"{root}.source.templateSessionId", 160)
    text(source.get("planVersion"), f"{root}.source.planVersion", 300)
    if source.get("planUpdatedAt") is not None:
        timestamp(source["planUpdatedAt"], f"{root}.source.planUpdatedAt")
    start = timestamp(value.get("startedAt"), f"{root}.startedAt")
    end = timestamp(value.get("finishedAt"), f"{root}.finishedAt")
    timestamp(value.get("savedAt"), f"{root}.savedAt")
    if value.get("durationSeconds") is not None:
        number(value["durationSeconds"], f"{root}.durationSeconds", 0, 604800)
    if start and end:
        a = dt.datetime.fromisoformat(start.replace("Z", "+00:00"))
        b = dt.datetime.fromisoformat(end.replace("Z", "+00:00"))
        if b < a:
            fail(root, "la hora final es anterior al inicio")
    sets = value.get("sets")
    if not isinstance(sets, list) or not 1 <= len(sets) <= 200:
        fail(f"{root}.sets", "incluye entre 1 y 200 series completadas")
    seen_ids: set[str] = set()
    seen_slots: set[tuple[str, str, int]] = set()
    for j, entry in enumerate(sets):
        path = f"{root}.sets[{j}]"
        validate_set(entry, path, seen_ids, seen_slots, completed=True)
    skipped = value.get("skippedSets", [])
    if not isinstance(skipped, list) or len(skipped) > 200:
        fail(f"{root}.skippedSets", "debe ser una lista de hasta 200 series")
    for j, entry in enumerate(skipped):
        validate_set(entry, f"{root}.skippedSets[{j}]", seen_ids, seen_slots, completed=False)
    return value


def validate_set(entry: Any, path: str, seen_ids: set[str], seen_slots: set[tuple[str, str, int]], completed: bool) -> None:
    if not isinstance(entry, dict):
        fail(path, "debe ser un objeto")
    key = identifier(entry.get("id"), path + ".id")
    exercise = text(entry.get("exercise"), path + ".exercise", 200)
    side = entry.get("side")
    if not isinstance(side, str) or side not in SIDES:
        fail(path + ".side", "usa Ambos, Izquierdo o Derecho")
    set_number = number(entry.get("number"), path + ".number", 1, 100, integer=True)
    slot = (exercise.strip(), side, set_number)
    if key in seen_ids or slot in seen_slots:
        fail(path, "serie repetida o marcada a la vez como completada y omitida")
    seen_ids.add(key)
    seen_slots.add(slot)
    if not completed:
        return
    load_type = entry.get("loadType")
    if not isinstance(load_type, str) or load_type not in LOAD_TYPES:
        fail(path + ".loadType", "falta una unidad de carga reconocible; no se puede inferir")
    unit = entry.get("unit")
    if not isinstance(unit, str) or unit not in {"reps", "seconds"}:
        fail(path + ".unit", "usa reps o seconds")
    weight = number(entry.get("weightKg"), path + ".weightKg", 0, 1000)
    number(entry.get("count"), path + ".count", 1, 10000, integer=True)
    if load_type == "bodyweight" and weight != 0:
        fail(path + ".weightKg", "peso corporal requiere 0 kg de carga externa")
    rir = entry.get("rir")
    if rir is not None:
        number(rir, path + ".rir", 0, 100, integer=True)
    if unit == "seconds" and rir is not None:
        fail(path + ".rir", "para una serie por segundos, RIR debe quedar null")
    if "plancha lateral" in exercise.casefold() and unit != "seconds":
        fail(path + ".unit", "la plancha lateral de este plan se registra en segundos")
    if exercise.strip().casefold() == "dead bug" and unit != "reps":
        fail(path + ".unit", "Dead bug se registra como repeticiones por lado")
    if "note" not in entry:
        entry["note"] = ""
    text(entry["note"], path + ".note", 1500, allow_empty=True)


def snapshot_workouts(data: dict[str, Any]) -> tuple[list[Any], str]:
    """Lee la colección medida, sin convertir resúmenes o estado en resultados.

    El envoltorio debe ser un respaldo completo reconocible. La validación de
    cada serie se realiza después; no se interpretan las medidas de progreso.
    """
    identifier(data.get("snapshotId"), "snapshotId")
    timestamp(data.get("exportedAt"), "exportedAt", optional=False)
    plan = data.get("plan")
    if not isinstance(plan, dict) or plan.get("schema") != "entrenador.plan.v1":
        fail("plan", "falta un plan compatible en el respaldo completo")
    source = plan.get("source")
    if not isinstance(source, dict):
        fail("plan.source", "falta el libro de origen")
    spreadsheet_id = text(source.get("spreadsheetId"), "plan.source.spreadsheetId", 200)
    routines = plan.get("routines")
    if not isinstance(routines, list) or not 1 <= len(routines) <= 30 or any(not isinstance(x, dict) for x in routines):
        fail("plan.routines", "se esperaba una lista de rutinas del plan")
    if "history" in plan and (not isinstance(plan["history"], list) or any(not isinstance(x, dict) for x in plan["history"])):
        fail("plan.history", "se esperaba una lista de resúmenes históricos")
    store = data.get("store")
    if not isinstance(store, dict) or store.get("schema") != STORE_SCHEMA:
        fail("store", "falta el historial local compatible del respaldo completo")
    for key in ("progressionDecisions", "exportedIds"):
        if store.get(key) is not None and not isinstance(store[key], dict):
            fail(f"store.{key}", "debe ser un objeto")
    if store.get("draft") is not None and not isinstance(store["draft"], dict):
        fail("store.draft", "debe ser un borrador o null")
    progress = store.get("progress")
    if progress is not None:
        if not isinstance(progress, dict) or progress.get("reviewEverySessions") not in (4, 8, 12):
            fail("store.progress", "se esperaba un registro de progreso con intervalo 4, 8 o 12")
        for key in ("checkins", "restDays"):
            entries = progress.get(key)
            if not isinstance(entries, list) or len(entries) > 10000 or any(not isinstance(x, dict) for x in entries):
                fail(f"store.progress.{key}", "se esperaba una lista de registros")
    raw = store.get("workouts")
    if not isinstance(raw, list) or len(raw) > 5000:
        fail("store.workouts", "se esperaba una lista de hasta 5000 entrenamientos")
    if not raw:
        fail("store.workouts", "no hay entrenamientos con series medidas para convertir; el plan, sus resúmenes históricos, las revisiones y los descansos se conservan en el JSON")
    return raw, spreadsheet_id


def validation_payload(data: Any) -> tuple[list[dict[str, Any]], list[str]]:
    if not isinstance(data, dict):
        fail("archivo", "se esperaba un objeto JSON de Entrenador 365")
    schema = data.get("schema")
    snapshot_source = None
    if schema == SINGLE_SCHEMA:
        raw = [data.get("workout")]
    elif schema == BACKUP_SCHEMA:
        raw = data.get("workouts")
        if not isinstance(raw, list) or not 1 <= len(raw) <= 5000:
            fail("workouts", "incluye entre 1 y 5000 entrenamientos")
    elif schema == DATA_SCHEMA:
        raw, snapshot_source = snapshot_workouts(data)
    else:
        fail("schema", f"formato desconocido; se admite {SINGLE_SCHEMA}, {BACKUP_SCHEMA} o {DATA_SCHEMA}")
    accepted: list[dict[str, Any]] = []
    warnings: list[str] = []
    seen: dict[str, str] = {}
    for i, item in enumerate(raw):
        if schema == DATA_SCHEMA and isinstance(item, dict) and (item.get("status") == "draft" or item.get("saveStatus") == "draft"):
            fail(f"store.workouts[{i}]", "un borrador no es un entrenamiento terminado para importar")
        workout = validate_workout(item, i)
        if snapshot_source is not None and workout["source"]["spreadsheetId"] != snapshot_source:
            fail(f"store.workouts[{i}].source.spreadsheetId", "no coincide con el libro del plan del respaldo")
        # savedAt describe la persistencia local, no un cambio en lo realizado.
        # Un rescate sin guardado y su copia guardada conservan la misma identidad.
        try:
            stable = canonical({key: item for key, item in workout.items() if key != "savedAt"})
        except (TypeError, ValueError, RecursionError) as exc:
            raise ValidationError(f"entrenamiento[{i}]: contiene datos adicionales no válidos para JSON") from exc
        key = workout["id"]
        if key in seen:
            if seen[key] != stable:
                fail("workouts", f"el identificador {key} aparece con contenido diferente; no se elige una versión automáticamente")
            warnings.append(f"Se omitió una copia idéntica del entrenamiento {key}.")
            continue
        seen[key] = stable
        accepted.append(workout)
    if len({x["source"]["spreadsheetId"] for x in accepted}) > 1:
        warnings.append("El archivo mezcla libros de origen. Revisa cada destino antes de importar.")
    if schema == DATA_SCHEMA:
        warnings.append("Del respaldo completo se convirtieron únicamente las series de store.workouts. El plan, plan.history, los borradores, las revisiones y los días de descanso o caminata permanecen en el JSON y no generan filas en este CSV.")
    if any("restIntervals" in x for x in accepted):
        warnings.append("Los intervalos del temporizador se conservan en restIntervals del JSON; no se convierten en series ni se añaden como columnas del CSV.")
    warnings.append("La plantilla de origen sirve como referencia: no autoriza sobrescribir esa sesión en Sheets.")
    warnings.append("Esta conversión no verifica el estado actual de la hoja ni confirma un guardado en Google.")
    return accepted, warnings


def csv_safe(value: Any) -> Any:
    """Neutraliza fórmulas al abrir texto en una hoja; conserva el JSON original."""
    if not isinstance(value, str):
        return value
    stripped = value.lstrip(" \t\r\n")
    if value.startswith(("\t", "\r", "\n")) or stripped.startswith(("=", "+", "-", "@")):
        return "'" + value
    return value


def as_csv(workouts: list[dict[str, Any]]) -> str:
    stream = io.StringIO(newline="")
    writer = csv.writer(stream, lineterminator="\n")
    writer.writerow(COLUMNS)
    for workout in workouts:
        source = workout["source"]
        for entry in workout["sets"]:
            unit = "segundos" if entry["unit"] == "seconds" else "repeticiones por lado" if entry["exercise"].strip().casefold() == "dead bug" else "repeticiones"
            row = [
                workout["id"], workout["performedOn"], workout["routine"], entry["exercise"],
                entry["side"], entry["number"], entry["weightKg"], LOAD_TYPES[entry["loadType"]],
                unit, entry["count"], "" if entry.get("rir") is None else entry["rir"],
                entry.get("note", ""), entry["id"], source["spreadsheetId"], source["templateSessionId"], source["planVersion"],
            ]
            writer.writerow([csv_safe(cell) for cell in row])
    return stream.getvalue()


def as_report(workouts: list[dict[str, Any]], warnings: list[str], original_name: str) -> str:
    total = sum(len(x["sets"]) for x in workouts)
    lines = ["# Revisión para pasar a Google Sheets", "", f"Archivo de origen: `{original_name}`.",
             f"Entrenamientos únicos: **{len(workouts)}**. Series completadas: **{total}**.",
             "", "**Estado: validado localmente, pendiente de importación.** No se ha consultado ni modificado Google Sheets.", "", "## Entrenamientos", ""]
    for workout in workouts:
        lines.extend([
            f"- **{workout['performedOn']} · {workout['routine']}**: {len(workout['sets'])} series; ID `{workout['id']}`.",
            f"  Referencia del plan: `{workout['source']['templateSessionId']}`; versión `{workout['source']['planVersion']}`.",
            f"  Libro de origen: `{workout['source']['spreadsheetId']}`. Series omitidas: {len(workout.get('skippedSets', []))}.",
        ])
    lines.extend(["", "## Antes de importar", ""])
    lines.extend(f"- {warning}" for warning in warnings)
    lines.extend([
        "- Lee la hoja actual y asigna cada entrenamiento a una sesión vacía con los mismos ejercicios, lados, series y tipos de carga.",
        "- Detecta el ID del entrenamiento antes de registrar. Exportar o convertir otra vez no crea un entrenamiento nuevo.",
        "- Conserva fórmulas, validación e histórico. No pegues este CSV encima de Entrenamientos.",
        "- RIR vacío se mantiene vacío; no equivale a cero. Las series omitidas no se rellenan.",
        "- El CSV neutraliza textos que podrían interpretarse como fórmulas. Usa el JSON original para preservar exactamente las observaciones.",
        "", "Para pedir la importación, adjunta el JSON original y escribe: «Registra estos entrenamientos en mi Sheets conservando el histórico». Luego comprueba la confirmación del guardado.", "",
    ])
    return "\n".join(lines)


def read_json(path: Path) -> Any:
    if path.stat().st_size > MAX_FILE_BYTES:
        fail("archivo", "supera 20 MiB; exporta un intervalo menor")
    def invalid_constant(value: str) -> None:
        fail("JSON", f"no se admite {value}")
    try:
        return json.loads(path.read_text(encoding="utf-8-sig"), parse_constant=invalid_constant)
    except (json.JSONDecodeError, UnicodeError) as exc:
        raise ValidationError(f"No se pudo leer un JSON UTF-8 válido: {exc}") from exc
    except (ValueError, RecursionError) as exc:
        if isinstance(exc, ValidationError):
            raise
        raise ValidationError("El JSON contiene números o estructuras que no se pueden procesar") from exc


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("json", type=Path, help="JSON de un entrenamiento, respaldo de entrenamientos o entrenador-datos.json exportado por la app")
    parser.add_argument("--output-dir", type=Path, help="Carpeta de salida; por defecto, la del JSON")
    parser.add_argument("--force", action="store_true", help="Permite reemplazar el CSV y la revisión si ya existen")
    args = parser.parse_args(argv)
    try:
        workouts, warnings = validation_payload(read_json(args.json))
        output = args.output_dir or args.json.parent
        csv_path = output / (args.json.stem + ".csv")
        report_path = output / (args.json.stem + "_revision.md")
        for path in (csv_path, report_path):
            if path.exists() and not args.force:
                raise ValidationError(f"Ya existe {path.name}. Usa otra carpeta o --force después de revisarlo.")
        csv_content = as_csv(workouts)
        report_content = as_report(workouts, warnings, args.json.name)
        output.mkdir(parents=True, exist_ok=True)
        csv_path.write_text(csv_content, encoding="utf-8-sig", newline="")
        report_path.write_text(report_content, encoding="utf-8")
    except (OSError, ValidationError) as exc:
        print(f"No se convirtió el archivo: {exc}", file=sys.stderr)
        return 2
    print(f"Validado: {len(workouts)} entrenamiento(s), {sum(len(x['sets']) for x in workouts)} series.")
    print(f"CSV: {csv_path}")
    print(f"Revisión: {report_path}")
    print("No se modificó Google Sheets. Para importar, utiliza el JSON original y verifica el destino actual.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
