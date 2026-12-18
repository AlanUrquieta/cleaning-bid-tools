// Run: node tests/estimate-economics.mjs
import assert from 'node:assert/strict';
import {estimate} from '../public/estimate.mjs';
const base={area:12000,speed:3000,visits:3,labor:25,supplies:100,overhead:100,margin:25};
const r=estimate(base);
assert.equal(r.hours,52);
assert.equal(r.cost,1500);
assert.equal(r.quote,2000);
assert.equal(r.profit,500);
assert.equal(r.annual,24000);
assert.ok(Math.abs(r.perVisit-2000/13)<1e-9);
for(const margin of [0,10,25,50,95]){
 const x=estimate({...base,margin});
 assert.ok(x.quote>=x.cost/(1-margin/100)-1e-8);
 assert.ok(x.quote-x.cost/(1-margin/100)<.010001);
}
for(const patch of [{speed:0},{margin:96},{labor:-1},{area:NaN},{visits:Infinity},{supplies:'100'}]) assert.throws(()=>estimate({...base,...patch}),RangeError);
assert.equal(estimate({...base,labor:0,supplies:0,overhead:0}).quote,0);
console.log('23 estimator economics and validation assertions passed');
