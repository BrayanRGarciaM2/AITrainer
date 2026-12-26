"""Pruebas con datos sintéticos; no representan entrenamientos del usuario."""

import contextlib
import copy
import csv
import importlib.util
import io
import json
from pathlib import Path
import tempfile
import unittest


MODULE_PATH = Path(__file__).resolve().parents[1] / "convertir_entrenamiento.py"
SPEC = importlib.util.spec_from_file_location("convertir_entrenamiento", MODULE_PATH)
converter = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(converter)


def sample_workout():
    return {
        "id": "3c9ce7bc-e2f6-46c1-a710-7182cc789e63",
        "performedOn": "2026-12-21",
        "routine": "Rutina sintética de pruebas",
        "source": {
            "spreadsheetId": "libro-sintetico-no-real",
            "templateSessionId": "S008",
            "planVersion": "pruebas-v1",
            "planUpdatedAt": "2026-12-21T10:00:00-05:00",
        },
        "startedAt": "2026-12-21T12:00:00-05:00",
        "finishedAt": "2026-12-21T12:30:00-05:00",
        "durationSeconds": 1800,
        "sets": [{
            "id": "press-1",
            "exercise": "Press de prueba",
            "side": "Ambos",
            "number": 1,
            "loadType": "perDumbbell",
            "unit": "reps",
            "weightKg": 25,
            "count": 30,
            "rir": 2,
            "note": "Dato sintético",
        }],
        "skippedSets": [],
        "savedAt": "2026-12-21T12:30:02-05:00",
    }


def single(workout=None):
    return {"schema": converter.SINGLE_SCHEMA, "workout": workout or sample_workout()}


def batch(*workouts):
    return {"schema": converter.BACKUP_SCHEMA, "exportedAt": "2026-12-21T18:00:00Z", "workouts": list(workouts)}


def snapshot(*workouts):
    return {
        "schema": converter.DATA_SCHEMA,
        "snapshotId": "snapshot-sintetico-1",
        "exportedAt": "2026-12-26T19:00:00Z",
        "plan": {
            "schema": "entrenador.plan.v1",
            "version": "pruebas-v1",
            "source": {"spreadsheetId": "libro-sintetico-no-real"},
            "routines": [{"id": "superior-a", "name": "Rutina sintética de pruebas", "exercises": []}],
            "history": [{"id": "sheet:S001", "routine": "Rutina anterior", "performedOn": "2026-12-01", "completedSets": 14, "plannedSets": 14}],
        },
        "store": {
            "schema": converter.STORE_SCHEMA,
            "workouts": list(workouts),
            "draft": {"id": "draft-sintetico", "results": {"press-1": {"completed": True, "weight": 5, "reps": 8}}},
            "progressionDecisions": {},
            "exportedIds": {},
            "progress": {
                "reviewEverySessions": 8,
                "checkins": [{"id": "review-sintetica", "performedOn": "2026-12-25", "createdAt": "2026-12-25T19:00:00Z", "sessionIds": [], "weightKg": None, "waistCm": None, "energy": 3, "notes": "Sin medidas corporales"}],
                "restDays": [{"id": "rest-sintetico", "performedOn": "2026-12-24", "createdAt": "2026-12-24T19:00:00Z", "kind": "walk", "minutes": 25, "notes": "Caminata sintética"}],
            },
        },
        "derivedState": {"nextRoutineId": "superior-a", "status": "ready"},
    }


class ValidationTests(unittest.TestCase):
    def test_single_is_lossless_and_repetitions_have_no_ten_cap(self):
        original = single()
        before = copy.deepcopy(original)
        workouts, _ = converter.validation_payload(original)
        self.assertEqual(original, before)
        self.assertEqual(workouts[0], original["workout"])
        self.assertEqual(workouts[0]["sets"][0]["count"], 30)
        self.assertIsNot(workouts[0], original["workout"])

    def test_saved_at_may_be_null_or_missing_after_storage_failure(self):
        for missing in (False, True):
            with self.subTest(missing=missing):
                workout = sample_workout()
                if missing:
                    del workout["savedAt"]
                else:
                    workout["savedAt"] = None
                self.assertEqual(len(converter.validation_payload(single(workout))[0]), 1)

    def test_identical_workout_id_is_deduplicated(self):
        workout = sample_workout()
        results, warnings = converter.validation_payload(batch(workout, copy.deepcopy(workout)))
        self.assertEqual(len(results), 1)
        self.assertTrue(any("copia idéntica" in message for message in warnings))

    def test_same_id_with_different_content_is_rejected(self):
        first = sample_workout()
        second = copy.deepcopy(first)
        second["sets"][0]["count"] = 12
        with self.assertRaisesRegex(converter.ValidationError, "contenido diferente"):
            converter.validation_payload(batch(first, second))

    def test_rescue_and_saved_copy_are_same_workout(self):
        for missing in (False, True):
            with self.subTest(missing=missing):
                rescued = sample_workout()
                saved = copy.deepcopy(rescued)
                if missing:
                    del rescued["savedAt"]
                else:
                    rescued["savedAt"] = None
                results, warnings = converter.validation_payload(batch(rescued, saved))
                self.assertEqual(len(results), 1)
                self.assertEqual(results[0], rescued)
                self.assertTrue(any("copia idéntica" in warning for warning in warnings))

    def test_same_template_allows_distinct_workout_ids(self):
        first = sample_workout()
        second = copy.deepcopy(first)
        second["id"] = "5ffb1a8e-ddc4-4401-9578-9ad2bf224665"
        second["performedOn"] = "2026-12-22"
        self.assertEqual(len(converter.validation_payload(batch(first, second))[0]), 2)

    def test_missing_or_ambiguous_load_type_is_rejected(self):
        for load_type in (None, "mancuernas", [], {}):
            with self.subTest(load_type=load_type):
                workout = sample_workout()
                workout["sets"][0]["loadType"] = load_type
                with self.assertRaises(converter.ValidationError):
                    converter.validation_payload(single(workout))

    def test_numeric_invalid_values_rejected(self):
        cases = {
            "weightKg": (-1, float("inf"), float("nan"), "25", None, True, 10 ** 1000),
            "count": (0, -1, 12.5, "12", None, False),
            "number": (0, 1.2, None, True),
            "rir": (-1, 101, 1.5, "2", False),
        }
        for key, values in cases.items():
            for value in values:
                with self.subTest(key=key, value=str(value)[:30]):
                    workout = sample_workout()
                    workout["sets"][0][key] = value
                    with self.assertRaises(converter.ValidationError):
                        converter.validation_payload(single(workout))

    def test_invalid_calendar_and_timestamps_rejected(self):
        cases = (("performedOn", "2026-02-30"), ("performedOn", "21/12/2026"),
                 ("startedAt", "2026-12-21T12:00:00"), ("finishedAt", "2026-12-21T11:00:00-05:00"),
                 ("durationSeconds", -1))
        for key, value in cases:
            with self.subTest(key=key, value=value):
                workout = sample_workout()
                workout[key] = value
                with self.assertRaises(converter.ValidationError):
                    converter.validation_payload(single(workout))

    def test_invalid_side_and_unit_types_rejected_cleanly(self):
        for key in ("side", "unit"):
            for value in ([], {}, None, "desconocido"):
                with self.subTest(key=key, value=value):
                    workout = sample_workout()
                    workout["sets"][0][key] = value
                    with self.assertRaises(converter.ValidationError):
                        converter.validation_payload(single(workout))

    def test_plancha_is_seconds_and_bodyweight_has_zero_external_load(self):
        workout = sample_workout()
        entry = workout["sets"][0]
        entry.update(exercise="Plancha lateral con rodillas", unit="seconds", weightKg=0,
                     loadType="bodyweight", rir=None, count=35, side="Izquierdo")
        self.assertEqual(len(converter.validation_payload(single(workout))[0]), 1)
        for key, value in (("weightKg", 85), ("rir", 2), ("unit", "reps")):
            invalid = copy.deepcopy(workout)
            invalid["sets"][0][key] = value
            with self.subTest(key=key):
                with self.assertRaises(converter.ValidationError):
                    converter.validation_payload(single(invalid))

    def test_dead_bug_uses_repetitions_per_side(self):
        workout = sample_workout()
        workout["sets"][0].update(exercise="Dead bug", loadType="bodyweight", weightKg=0)
        values, _ = converter.validation_payload(single(workout))
        row = next(csv.DictReader(io.StringIO(converter.as_csv(values))))
        self.assertEqual(row["Unidad"], "repeticiones por lado")
        workout["sets"][0].update(unit="seconds", rir=None)
        with self.assertRaises(converter.ValidationError):
            converter.validation_payload(single(workout))

    def test_duplicate_set_id_and_semantic_slot_rejected(self):
        for same_id in (False, True):
            workout = sample_workout()
            other = copy.deepcopy(workout["sets"][0])
            if same_id:
                other["number"] = 2
            else:
                other["id"] = "different-id"
            workout["sets"].append(other)
            with self.subTest(same_id=same_id):
                with self.assertRaises(converter.ValidationError):
                    converter.validation_payload(single(workout))

    def test_completed_and_skipped_overlap_rejected(self):
        workout = sample_workout()
        workout["skippedSets"] = [{key: workout["sets"][0][key] for key in ("id", "exercise", "side", "number")}]
        with self.assertRaises(converter.ValidationError):
            converter.validation_payload(single(workout))

    def test_skipped_series_are_not_csv_completed_rows(self):
        workout = sample_workout()
        workout["skippedSets"] = [{"id": "skipped-2", "exercise": "Press de prueba", "side": "Ambos", "number": 2}]
        values, _ = converter.validation_payload(single(workout))
        self.assertEqual(len(list(csv.DictReader(io.StringIO(converter.as_csv(values))))), 1)


class SnapshotTests(unittest.TestCase):
    def test_complete_snapshot_extracts_only_workouts_and_preserves_all_source_data(self):
        source = snapshot(sample_workout())
        before = copy.deepcopy(source)
        values, warnings = converter.validation_payload(source)
        self.assertEqual(values, [source["store"]["workouts"][0]])
        self.assertEqual(source, before)
        self.assertIsNot(values[0], source["store"]["workouts"][0])
        rows = list(csv.DictReader(io.StringIO(converter.as_csv(values))))
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["ID_entrenamiento"], sample_workout()["id"])
        self.assertTrue(any("únicamente" in warning and "store.workouts" in warning for warning in warnings))
        self.assertEqual(converter.as_csv(values), converter.as_csv(converter.validation_payload(single())[0]))

    def test_malformed_snapshot_wrapper_is_rejected(self):
        changes = [
            (("snapshotId",), None), (("exportedAt",), "2026-12-26"),
            (("plan",), None), (("plan", "schema"), "desconocido"),
            (("plan", "source"), []), (("plan", "source", "spreadsheetId"), ""),
            (("plan", "routines"), []), (("plan", "history"), "no es una lista"),
            (("store",), []), (("store", "schema"), "entrenador365.store.v1"),
            (("store", "workouts"), {}), (("store", "progressionDecisions"), []),
            (("store", "draft"), []), (("store", "progress"), []),
            (("store", "progress", "reviewEverySessions"), 9),
            (("store", "progress", "checkins"), {}),
            (("store", "progress", "restDays"), [None]),
        ]
        for keys, value in changes:
            with self.subTest(keys=keys):
                source = snapshot(sample_workout())
                target = source
                for key in keys[:-1]:
                    target = target[key]
                target[keys[-1]] = value
                with self.assertRaises(converter.ValidationError):
                    converter.validation_payload(source)

    def test_snapshot_rejects_results_from_another_book(self):
        source = snapshot(sample_workout())
        source["store"]["workouts"][0]["source"]["spreadsheetId"] = "otro-libro"
        with self.assertRaisesRegex(converter.ValidationError, "no coincide"):
            converter.validation_payload(source)

    def test_snapshot_validates_measured_results_and_never_uses_top_level_fallback(self):
        for field in ("count", "weightKg"):
            with self.subTest(field=field):
                source = snapshot(sample_workout())
                source["store"]["workouts"][0]["sets"][0][field] = None
                with self.assertRaises(converter.ValidationError):
                    converter.validation_payload(source)
        source = snapshot()
        source["workouts"] = [sample_workout()]
        with self.assertRaisesRegex(converter.ValidationError, "no hay entrenamientos"):
            converter.validation_payload(source)
        del source["store"]["workouts"]
        with self.assertRaises(converter.ValidationError):
            converter.validation_payload(source)

    def test_snapshot_with_only_history_draft_and_checkins_has_no_workouts_to_convert(self):
        source = snapshot()
        self.assertTrue(source["plan"]["history"])
        self.assertTrue(source["store"]["draft"]["results"])
        self.assertTrue(source["store"]["progress"]["checkins"])
        with self.assertRaisesRegex(converter.ValidationError, "no hay entrenamientos con series medidas"):
            converter.validation_payload(source)

    def test_draft_marked_as_workout_is_not_exported_as_finished_training(self):
        for key in ("status", "saveStatus"):
            with self.subTest(key=key):
                source = snapshot(sample_workout())
                source["store"]["workouts"][0][key] = "draft"
                with self.assertRaisesRegex(converter.ValidationError, "borrador"):
                    converter.validation_payload(source)

    def test_snapshot_duplicates_follow_the_existing_identity_rules(self):
        first = sample_workout()
        values, _ = converter.validation_payload(snapshot(first, copy.deepcopy(first)))
        self.assertEqual(len(values), 1)
        changed = copy.deepcopy(first)
        changed["sets"][0]["count"] = 29
        with self.assertRaisesRegex(converter.ValidationError, "contenido diferente"):
            converter.validation_payload(snapshot(first, changed))

    def test_timer_intervals_are_preserved_in_json_and_do_not_change_csv_columns(self):
        workout = sample_workout()
        workout["restIntervals"] = [{
            "id": "rest-timer-1", "setId": "press-1", "targetSeconds": 90,
            "startedAt": "2026-12-21T12:10:00-05:00", "endedAt": "2026-12-21T12:11:32-05:00",
            "elapsedSeconds": 92, "endReason": "next-set",
        }]
        source = snapshot(workout)
        before = copy.deepcopy(source)
        values, warnings = converter.validation_payload(source)
        self.assertEqual(source, before)
        self.assertEqual(values[0]["restIntervals"], workout["restIntervals"])
        rows = csv.DictReader(io.StringIO(converter.as_csv(values)))
        self.assertEqual(rows.fieldnames, converter.COLUMNS)
        self.assertEqual(len(list(rows)), 1)
        self.assertTrue(any("restIntervals" in warning for warning in warnings))
        self.assertEqual(converter.as_csv(values), converter.as_csv(converter.validation_payload(single())[0]))

    def test_invalid_additional_json_number_is_rejected_cleanly(self):
        workout = sample_workout()
        workout["restIntervals"] = [{"elapsedSeconds": float("inf")}]
        with self.assertRaisesRegex(converter.ValidationError, "datos adicionales"):
            converter.validation_payload(snapshot(workout))


class CsvTests(unittest.TestCase):
    def test_null_rir_is_blank_and_zero_is_zero(self):
        for rir, expected in ((None, ""), (0, "0")):
            with self.subTest(rir=rir):
                workout = sample_workout()
                workout["sets"][0]["rir"] = rir
                values, _ = converter.validation_payload(single(workout))
                row = next(csv.DictReader(io.StringIO(converter.as_csv(values))))
                self.assertEqual(row["RIR"], expected)
                self.assertEqual(row["Tipo_carga"], "Dos mancuernas (kg por cada una)")
                self.assertEqual(row["Peso_kg"], "25")

    def test_formula_text_is_neutralized_and_json_note_stays_lossless(self):
        for note in ('=HYPERLINK("https://example.test", "texto")', " +1+1", "@SUM(1,2)",
                     "-1+1", "\tformula", "\ncomienza con salto"):
            with self.subTest(note=note):
                workout = sample_workout()
                workout["sets"][0]["note"] = note
                values, _ = converter.validation_payload(single(workout))
                row = next(csv.DictReader(io.StringIO(converter.as_csv(values))))
                self.assertEqual(row["Observaciones"], "'" + note)
                self.assertEqual(workout["sets"][0]["note"], note)
                self.assertEqual(values[0]["sets"][0]["note"], note)

    def test_csv_quotes_and_newlines_round_trip(self):
        workout = sample_workout()
        note = 'Primera línea, con "comillas"\nSegunda línea: sentí fatiga'
        workout["sets"][0]["note"] = note
        values, _ = converter.validation_payload(single(workout))
        row = next(csv.DictReader(io.StringIO(converter.as_csv(values))))
        self.assertEqual(row["Observaciones"], note)
        self.assertEqual(row["Libro_origen"], "libro-sintetico-no-real")


class CliTests(unittest.TestCase):
    def run_cli(self, *args):
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            return converter.main(list(map(str, args)))

    def test_source_preserved_and_existing_outputs_not_overwritten(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            source = root / "sintetico.json"
            original = json.dumps(single(), ensure_ascii=False, indent=2)
            source.write_text(original, encoding="utf-8")
            self.assertEqual(self.run_cli(source), 0)
            self.assertEqual(source.read_text(encoding="utf-8"), original)
            self.assertTrue((root / "sintetico.csv").read_bytes().startswith(b"\xef\xbb\xbf"))
            self.assertIn("pendiente de importación", (root / "sintetico_revision.md").read_text(encoding="utf-8"))
            (root / "sintetico.csv").write_text("conservar", encoding="utf-8")
            self.assertEqual(self.run_cli(source), 2)
            self.assertEqual((root / "sintetico.csv").read_text(encoding="utf-8"), "conservar")
            self.assertEqual(self.run_cli(source, "--force"), 0)

    def test_invalid_json_or_nonfinite_number_creates_no_output(self):
        for content in ("{incompleto", '{"schema":"entrenador365.workout.v1","workout":NaN}',
                        json.dumps(single()).replace('"count": 30', '"count": 1e10000')):
            with self.subTest(content=content[:40]), tempfile.TemporaryDirectory() as folder:
                root = Path(folder)
                source = root / "invalido.json"
                source.write_text(content, encoding="utf-8")
                self.assertEqual(self.run_cli(source), 2)
                self.assertEqual(sorted(p.name for p in root.iterdir()), ["invalido.json"])

    def test_canonical_file_conversion_preserves_snapshot_and_existing_outputs(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            source = root / "entrenador-datos.json"
            original = json.dumps(snapshot(sample_workout()), ensure_ascii=False, indent=2)
            source.write_text(original, encoding="utf-8")
            self.assertEqual(self.run_cli(source), 0)
            self.assertEqual(source.read_text(encoding="utf-8"), original)
            csv_path = root / "entrenador-datos.csv"
            rows = list(csv.DictReader(io.StringIO(csv_path.read_text(encoding="utf-8-sig"))))
            self.assertEqual(len(rows), 1)
            report = (root / "entrenador-datos_revision.md").read_text(encoding="utf-8")
            self.assertIn("store.workouts", report)
            self.assertIn("plan.history", report)
            self.assertEqual(self.run_cli(source), 2)
            self.assertEqual(source.read_text(encoding="utf-8"), original)

    def test_snapshot_with_no_measured_workout_creates_no_empty_csv(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            source = root / "entrenador-datos.json"
            original = json.dumps(snapshot(), ensure_ascii=False)
            source.write_text(original, encoding="utf-8")
            self.assertEqual(self.run_cli(source), 2)
            self.assertEqual(sorted(p.name for p in root.iterdir()), [source.name])
            self.assertEqual(source.read_text(encoding="utf-8"), original)


if __name__ == "__main__":
    unittest.main()
