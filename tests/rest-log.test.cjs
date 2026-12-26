'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const rest = require('../rest-log.js');
const t0 = Date.parse('2026-12-26T17:00:00Z');
function draft(seconds = 90) { return {id:'session-1',restLog:[],timer:{kind:'rest',original:seconds,total:seconds,deadline:t0+seconds*1000,paused:false,finished:false}}; }

test('a background timer records its deadline, not the later reopening time', () => {
  const d=draft();rest.start(d,t0,'set-1');
  const log=rest.close(d,'timer_completed',t0+3600000);
  assert.equal(log.activeSeconds,90);assert.equal(log.elapsedSeconds,90);
  assert.equal(log.afterSetId,'set-1');assert.equal(log.endedAt,new Date(t0+90000).toISOString());
  assert.equal(rest.close(d,'timer_completed',t0+7200000),null);assert.equal(d.restLog.length,1);
});
test('pauses are distinguished from the active countdown and survive serialization', () => {
  let d=draft();rest.start(d,t0,'set-1');rest.pause(d.timer,t0+30000);d.timer.paused=true;
  d=JSON.parse(JSON.stringify(d));rest.resume(d.timer,t0+50000);d.timer.paused=false;d.timer.deadline+=20000;
  const log=rest.close(d,'timer_completed',t0+110000);
  assert.deepEqual([log.elapsedSeconds,log.activeSeconds,log.pausedSeconds],[110,90,20]);
});
test('an early end while paused includes the open pause without pretending it counted down', () => {
  const d=draft();rest.start(d,t0);rest.pause(d.timer,t0+10000);d.timer.paused=true;
  const log=rest.close(d,'ended_early',t0+40000);
  assert.deepEqual([log.elapsedSeconds,log.activeSeconds,log.pausedSeconds],[40,10,30]);assert.equal(log.reason,'ended_early');
});
test('pausing after an overdue background timer does not manufacture an hour of rest', () => {
  const d=draft();rest.start(d,t0,'set-1');rest.pause(d.timer,t0+3600000);d.timer.paused=true;
  const log=rest.close(d,'session_finished',t0+3630000);
  assert.deepEqual([log.elapsedSeconds,log.activeSeconds,log.pausedSeconds],[90,90,0]);
  assert.equal(log.reason,'timer_completed');
});
test('extensions preserve the initially prescribed rest and record the new target', () => {
  const d=draft();rest.start(d,t0,'set-1');d.timer.total+=15;d.timer.deadline+=15000;
  const log=rest.close(d,'timer_completed',t0+105000);
  assert.deepEqual([log.plannedSeconds,log.targetSeconds,log.activeSeconds],[90,105,105]);
});
test('restarts close the previous interval and create a new unique one', () => {
  const d=draft();rest.start(d,t0,'set-1');const first=rest.close(d,'restarted',t0+10000);
  d.timer={kind:'rest',original:90,total:90,deadline:t0+100000,paused:false};rest.start(d,t0+10000,'set-1');
  const second=rest.close(d,'replaced',t0+15000);
  assert.notEqual(first.id,second.id);assert.deepEqual(d.restLog.map(e=>e.activeSeconds),[10,5]);assert.equal(second.reason,'replaced');
});
test('legacy timers and warmups do not fabricate a rest history', () => {
  const d=draft();assert.equal(rest.close(d,'session_finished',t0+30000),null);assert.equal(d.restLog.length,0);
  d.timer.kind='warmup';assert.equal(rest.start(d,t0),null);assert.equal(rest.close(d,'timer_completed',t0+90000),null);
});
test('finishing a workout records an unfinished timer only up to that moment', () => {
  const d=draft();rest.start(d,t0,'set-1');const log=rest.close(d,'session_finished',t0+23000);
  assert.equal(log.activeSeconds,23);assert.equal(log.reason,'session_finished');
});
test('import validation rejects negative, duplicate and inconsistent intervals', () => {
  const d=draft();rest.start(d,t0,'set-1');const log=rest.close(d,'timer_completed',t0+90000);
  assert.deepEqual(rest.validateIntervals([log]),[log]);
  assert.throws(()=>rest.validateIntervals([log,log]),/identidad/);
  assert.throws(()=>rest.validateIntervals([{...log,activeSeconds:-1}]),/duración/);
  assert.throws(()=>rest.validateIntervals([{...log,pausedSeconds:2}]),/inconsistentes/);
  assert.throws(()=>rest.validateIntervals([{...log,endedAt:'not a date'}]),/fechas/);
});
