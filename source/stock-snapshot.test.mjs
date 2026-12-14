import test from 'node:test';
import assert from 'node:assert/strict';
import { vehicles } from '../app/vehicles.ts';
import { modelStock, stockSnapshot, stockListingUrl } from '../app/stock-snapshot.ts';

test('dealer snapshot coverage reconciles with all car listings',()=>{
  assert.equal(Object.values(modelStock).reduce((sum,stock)=>sum+stock.count,0),stockSnapshot.coveredCarListings);
  assert.equal(stockSnapshot.coveredCarListings+stockSnapshot.otherCarListings,stockSnapshot.carListings);
  assert.equal(Object.keys(modelStock).length,vehicles.length);
});

test('variant and powertrain breakdowns reconcile within every model range',()=>{
  for(const vehicle of vehicles){
    const stock=modelStock[vehicle.name];
    assert.ok(stock,vehicle.name);
    assert.equal(stock.variants.reduce((sum,variant)=>sum+variant.count,0),stock.count,vehicle.name);
    assert.equal(Object.values(stock.fuelCounts).reduce((sum,count)=>sum+count,0),stock.count,vehicle.name);
    assert.ok(stock.examples.length<=stock.count,vehicle.name);
  }
});

test('listing examples remain unique and consistent with their audited model range',()=>{
  const ids=new Set();
  for(const stock of Object.values(modelStock)){
    for(const example of stock.examples){
      assert.match(example.id,/^\d+$/);
      assert.equal(ids.has(example.id),false,example.id);
      ids.add(example.id);
      assert.ok(example.price>=stock.fromPrice && example.price<=stock.toPrice,example.id);
      const year=Number(example.title.slice(0,4));
      assert.ok(year>=stock.years[0] && year<=stock.years[1],example.id);
      assert.ok(stock.fuelCounts[example.fuel]>0,example.id);
      assert.ok(example.kilometres>0 && example.engineCc>0,example.id);
      assert.equal(new URL(stockListingUrl(example.id)).hostname,'www.trademe.co.nz');
    }
  }
  assert.equal(ids.size,37);
});
