import test from 'node:test';
import assert from 'node:assert/strict';
import { filterShowroom, defaultShowroomFilters } from '../app/showroom-models.ts';
import { vehicles } from '../app/vehicles.ts';

test('make, body and hybrid filters combine rather than override each other',()=>{
  const result=filterShowroom({...defaultShowroomFilters,brand:'Toyota',body:'SUV',hybridOnly:true},vehicles);
  assert.deepEqual(result.map(vehicle=>vehicle.name).sort(),['Toyota C-HR','Toyota Harrier']);
});
test('search matches a supplied document reference',()=>{
  assert.deepEqual(filterShowroom({...defaultShowroomFilters,search:'2656'},vehicles).map(vehicle=>vehicle.name),['Toyota Aqua']);
});
test('search ignores punctuation and whitespace and requires all tokens',()=>{
  assert.deepEqual(filterShowroom({...defaultShowroomFilters,search:'  LEXUS gs/is  350  performance '},vehicles).map(vehicle=>vehicle.name),['Lexus GS/IS 350']);
});
test('MPV search includes both supplied family models',()=>{
  assert.deepEqual(filterShowroom({...defaultShowroomFilters,search:'mpv'},vehicles).map(vehicle=>vehicle.name),['Toyota Alphard','Toyota Estima']);
});
test('incompatible filters produce no results and defaults restore all models',()=>{
  assert.equal(filterShowroom({...defaultShowroomFilters,brand:'Lexus',body:'Family'},vehicles).length,0);
  assert.equal(filterShowroom(defaultShowroomFilters,vehicles).length,13);
});
test('sorting leaves source order and objects unchanged',()=>{
  const original=structuredClone(vehicles);
  const sorted=filterShowroom({...defaultShowroomFilters,sort:'name'},vehicles);
  assert.equal(sorted[0].name,'Lexus CT');
  assert.equal(sorted.at(-1).name,'Toyota Spade');
  assert.deepEqual(vehicles,original);
});
