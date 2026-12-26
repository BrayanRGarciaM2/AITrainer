'use strict';
// Historial simulado para probar la continuidad del ciclo sin depender de datos personales.
module.exports = function planFixture() {
  const plan = JSON.parse(JSON.stringify(require('../plan.json')));
  plan.history = [1, 2, 3, 4, 18].map((day, i) => {
    const session = 'S00' + (i + 1);
    return {
      id: 'sheet:' + session, sourceSessionId: session,
      spreadsheetId: plan.source.spreadsheetId, order: i,
      performedOn: '2026-12-' + String(day).padStart(2, '0'),
      routineId: i === 4 ? 'inferior-a' : 'prueba',
      routine: i === 4 ? 'Inferior A' : 'Rutina de prueba',
      status: 'completed', completedSets: 12, plannedSets: 12
    };
  });
  return plan;
};
