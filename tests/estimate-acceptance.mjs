import assert from 'node:assert/strict';
import {estimate} from '../public/estimate.mjs';
// Run: node tests/estimate-acceptance.mjs
const base = {"area":5000,"speed":2500,"visits":3,"labor":25,"supplies":100,"overhead":50,"margin":20};
const cases = [[{},1000],[{"margin":0},800],[{"labor":0,"supplies":0,"overhead":0},0],[{"margin":50},1600],[{"visits":6},1812.5]];
for (const [patch, expected] of cases) {
  const result = estimate({...base, ...patch});
  assert.equal(result.quote, expected);
  assert.equal(result.annual, expected * 12);
}
for (const patch of [{speed:0},{margin:100},{area:NaN},{visits:0},{labor:-1}]) {
  assert.throws(() => estimate({...base,...patch}), RangeError);
}
console.log('10 acceptance cases passed');
