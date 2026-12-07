import test from 'node:test';
import assert from 'node:assert/strict';
import { computeSunSimulation, formatSolarHour } from './solar3dMath';

test('solar output peaks near midday and drops at sunrise/sunset', () => {
  const morning = computeSunSimulation(7.0, 20);
  const noon = computeSunSimulation(12.0, 20);
  const evening = computeSunSimulation(17.0, 20);

  assert.ok(noon.captureEfficiencyPct > morning.captureEfficiencyPct);
  assert.ok(noon.captureEfficiencyPct > evening.captureEfficiencyPct);
  assert.ok(noon.altitudeDeg > 55);
  assert.ok(noon.indicativeOutputKw > 6.5);
  assert.ok(morning.sunPosition.x > 0, 'Morning sun should be in the East (+X)');
  assert.ok(evening.sunPosition.x < 0, 'Evening sun should be in the West (-X)');
});

test('panel tilt angle measurably adjusts incidence capture', () => {
  const flat = computeSunSimulation(12.0, 5);
  const optimal = computeSunSimulation(12.0, 20);
  const steep = computeSunSimulation(12.0, 35);

  assert.ok(optimal.captureEfficiencyPct >= flat.captureEfficiencyPct);
  assert.ok(optimal.captureEfficiencyPct >= steep.captureEfficiencyPct);
});

test('formats solar hours cleanly into 12-hour labels', () => {
  assert.equal(formatSolarHour(7.5), '7:30 AM');
  assert.equal(formatSolarHour(12.0), '12:00 PM');
  assert.equal(formatSolarHour(16.25), '4:15 PM');
});
