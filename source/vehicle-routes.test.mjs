import test from 'node:test';
import assert from 'node:assert/strict';
import { vehicles, vehicleSlug, vehiclePath, getVehicleBySlug } from '../app/vehicles.ts';

test('all supplied models have unique, addressable detail routes',()=>{
  assert.equal(new Set(vehicles.map(vehicleSlug)).size,13);
  for(const vehicle of vehicles){
    assert.equal(getVehicleBySlug(vehicleSlug(vehicle)),vehicle);
    assert.match(vehiclePath(vehicle),/^\/showroom\/[a-z0-9]+(?:-[a-z0-9]+)*$/);
  }
});
test('punctuation in the supplied model names produces stable safe routes',()=>{
  assert.equal(vehiclePath(vehicles.find(vehicle=>vehicle.name==='Lexus GS/IS 350')),'/showroom/lexus-gs-is-350');
  assert.equal(vehiclePath(vehicles.find(vehicle=>vehicle.name==='Toyota C-HR')),'/showroom/toyota-c-hr');
});
test('unknown model paths do not silently show a different vehicle',()=>{
  assert.equal(getVehicleBySlug('not-a-vehicle'),undefined);
});
