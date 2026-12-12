import assert from 'node:assert/strict';
import test from 'node:test';
import { getJourneyState } from '../app/journey-motion.ts';

test('arrives at each stop in order', () => {
  for (let step = 0; step < 4; step++) {
    const state = getJourneyState(step / 3);
    assert.equal(state.activeStep, step);
    assert.equal(state.position, step / 3);
  }
});
test('waits at each stop before and after travelling', () => {
  for (let leg = 0; leg < 3; leg++) {
    assert.equal(getJourneyState((leg + .1) / 3).position, leg / 3);
    assert.equal(getJourneyState((leg + .9) / 3).position, (leg + 1) / 3);
  }
});
test('moves continuously forward and retraces the same route on reverse scroll', () => {
  let previous = 0;
  const forward = [];
  for (let index = 0; index <= 1000; index++) {
    const state = getJourneyState(index / 1000);
    assert.ok(state.position >= previous);
    assert.ok(state.position - previous < .003);
    assert.ok(state.activeStep >= 0 && state.activeStep <= 3);
    forward.push(state);
    previous = state.position;
  }
  for (let index = 1000; index >= 0; index--) assert.deepEqual(getJourneyState(index / 1000), forward[index]);
});
test('clamps outside scroll bounds and rejects non-finite input', () => {
  assert.deepEqual(getJourneyState(-1), { position: 0, activeStep: 0 });
  assert.deepEqual(getJourneyState(2), { position: 1, activeStep: 3 });
  for (const invalid of [NaN, Infinity, -Infinity]) assert.deepEqual(getJourneyState(invalid), { position: 0, activeStep: 0 });
});
