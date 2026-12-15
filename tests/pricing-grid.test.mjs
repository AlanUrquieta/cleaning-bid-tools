import {test} from 'node:test';
import assert from 'node:assert/strict';
import {estimate} from '../public/estimate.mjs';
// Public estimator: deterministic pricing invariants across 120 scenarios.
test('pricing grid reconciles costs, margins and annual totals',()=>{
 for(const area of [100,5000,25000,100000]) for(const visits of [.5,1,3,5,7]) for(const margin of [0,10,20,35,50,95]) {
  const e=estimate({area,speed:2500,visits,labor:25,supplies:100,overhead:50,margin});
  const cost=area/2500*visits*52/12*25+150;
  assert.ok(Math.abs(e.cost-cost)<1e-7);
  assert.ok(e.quote>=cost/(1-margin/100)-1e-7);
  assert.ok(e.quote-cost/(1-margin/100)<.010001);
  assert.ok(Math.abs(e.perVisit*visits*52-e.annual)<1e-6);
  assert.ok(Math.abs(e.profit-(e.quote-cost))<1e-7);
 }
});
