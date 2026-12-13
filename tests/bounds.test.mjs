import {test} from 'node:test';
import assert from 'node:assert/strict';
import {estimate} from '../public/estimate.mjs';
const base={area:5000,speed:2500,visits:3,labor:25,supplies:100,overhead:50,margin:20};
test('rejects invalid and nonfinite inputs',()=>{
 for(const [key,value] of [['area',0],['speed',0],['visits',0],['labor',-1],['supplies',-1],['overhead',-1],['margin',96],['area',NaN],['labor',Infinity],['speed','2500']]) assert.throws(()=>estimate({...base,[key]:value}),RangeError);
});
test('zero costs produce zero quote',()=>assert.equal(estimate({...base,labor:0,supplies:0,overhead:0}).quote,0));
test('rounds fractional cents upward',()=>assert.equal(estimate({...base,labor:0,supplies:1,overhead:0,margin:30}).quote,1.43));
test('higher target margins increase quote',()=>{
 const quotes=[0,20,50,95].map(margin=>estimate({...base,margin}).quote);
 assert.deepEqual(quotes,[800,1000,1600,16000]);
});
test('fractional weekly visits reconcile annual and per-visit prices',()=>{
 const e=estimate({...base,visits:.5});
 assert.ok(Math.abs(e.perVisit*26-e.annual)<1e-8);
 assert.ok(e.quote>=e.cost/.8-1e-8);
});
