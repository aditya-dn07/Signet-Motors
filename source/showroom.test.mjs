import test from 'node:test';
import assert from 'node:assert/strict';
import { filterShowroom, defaultShowroomFilters, showroomFiltersFromQuery, matchingStockExamples } from '../app/showroom-models.ts';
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

test('hero search query combines make, model, body and hybrid filters',()=>{
  const filters=showroomFiltersFromQuery({search:'premium',brand:'Toyota',model:'Toyota Harrier',body:'SUV',hybridOnly:'true'});
  assert.deepEqual(filterShowroom(filters,vehicles).map(vehicle=>vehicle.name),['Toyota Harrier']);
});

test('body style links populate the catalogue and invalid query values fall back safely',()=>{
  assert.deepEqual(filterShowroom(showroomFiltersFromQuery({body:'Family'}),vehicles).map(vehicle=>vehicle.name),['Toyota Alphard','Toyota Estima']);
  assert.deepEqual(showroomFiltersFromQuery({brand:'unknown',body:'unknown',search:['ignored'],hybridOnly:'false',sort:'unknown'}),defaultShowroomFilters);
});

test('hybrid filter includes mixed-powertrain model ranges confirmed in dealer inventory',()=>{
  const result=filterShowroom({...defaultShowroomFilters,hybridOnly:true},vehicles);
  for(const name of ['Toyota Alphard','Toyota Estima','Lexus LS']) assert.ok(result.some(vehicle=>vehicle.name===name));
  assert.equal(result.some(vehicle=>vehicle.name==='Toyota Spade'),false);
});

test('search finds audited model variants and trims',()=>{
  for(const [search,expected] of [['RX450hL','Lexus RX'],['LS500h','Lexus LS'],['Alphard SR C','Toyota Alphard'],['Estima Aeras','Toyota Estima']]){
    assert.deepEqual(filterShowroom({...defaultShowroomFilters,search},vehicles).map(vehicle=>vehicle.name),[expected]);
  }
});

test('hero query retains price, odometer, model and year selections',()=>{
  const filters=showroomFiltersFromQuery({brand:'Toyota',model:'Toyota Aqua',priceMin:'10000',priceMax:'15000',kmMin:'50000',kmMax:'75000',yearMin:'2015',yearMax:'2020',fuel:'Hybrid'});
  const result=filterShowroom(filters,vehicles);
  assert.deepEqual(result.map(vehicle=>vehicle.name),['Toyota Aqua']);
  assert.deepEqual(matchingStockExamples(result[0],filters).map(stock=>stock.id),['6222772682']);
});

test('price and odometer must match the same listing, including boundaries',()=>{
  const aqua=vehicles.find(vehicle=>vehicle.name==='Toyota Aqua');
  assert.deepEqual(matchingStockExamples(aqua,{...defaultShowroomFilters,priceMax:'10000',kmMax:'75000'}),[]);
  assert.deepEqual(matchingStockExamples(aqua,{...defaultShowroomFilters,priceMin:'13990',priceMax:'13990',kmMin:'68800',kmMax:'68800'}).map(stock=>stock.id),['6222772682']);
});

test('year, powertrain and variant keywords apply to the same listing',()=>{
  const ls=vehicles.find(vehicle=>vehicle.name==='Lexus LS');
  assert.equal(matchingStockExamples(ls,{...defaultShowroomFilters,fuel:'Petrol',yearMin:'2020'}).length,0);
  assert.equal(matchingStockExamples(ls,{...defaultShowroomFilters,fuel:'Hybrid',yearMin:'2020'}).length,1);
  const rx=vehicles.find(vehicle=>vehicle.name==='Lexus RX');
  assert.equal(matchingStockExamples(rx,{...defaultShowroomFilters,search:'450hL',priceMax:'50000'}).length,0);
  assert.deepEqual(matchingStockExamples(rx,{...defaultShowroomFilters,search:'RX450hL',priceMax:'60000'}).map(stock=>stock.id),['5621313119','5445075637']);
});

test('listing year keywords combine with numeric filters',()=>{
  const filters={...defaultShowroomFilters,search:'2017 Aqua',priceMax:'15000',kmMax:'75000'};
  const result=filterShowroom(filters,vehicles);
  assert.deepEqual(result.map(vehicle=>vehicle.name),['Toyota Aqua']);
  assert.deepEqual(matchingStockExamples(result[0],filters).map(stock=>stock.id),['6222772682']);
});

test('invalid numeric query values are ignored and reversed ranges return no listings',()=>{
  const filters=showroomFiltersFromQuery({priceMin:'-1',priceMax:'NaN',kmMax:['75000'],yearMin:'1800',kmMin:'Infinity'});
  assert.deepEqual(filters,defaultShowroomFilters);
  assert.equal(filterShowroom({...defaultShowroomFilters,priceMin:'40000',priceMax:'10000'},vehicles).length,0);
});
