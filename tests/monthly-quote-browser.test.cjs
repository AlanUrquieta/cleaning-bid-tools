// Run: node --test tests/monthly-quote-browser.test.cjs
// Tests the actual inline script with a minimal DOM stub; not a real browser.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../tools/monthly-quote-calculator.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
function submit(values) {
  let handler, prevented = false;
  const fields = Object.fromEntries(values.map((value, i) => ['f'+i, {value, valueAsNumber: value === '' ? NaN : Number(value)}]));
  const result = {textContent: ''};
  const nodes = {...fields, result, quote: {addEventListener(type, fn) {assert.equal(type, 'submit'); handler = fn;}}};
  vm.runInNewContext(script, {document: {getElementById: id => nodes[id]}});
  handler({preventDefault() {prevented = true;}});
  assert.equal(prevented, true);
  return result.textContent;
}
const base = ['52','2','90','20.00','40.00','25'];
for (const [name, changes, expected] of [
  ['published example', {}, 'Minimum monthly quote: $400.00'],
  ['zero margin', {5:'0'}, 'Minimum monthly quote: $300.00'],
  ['round upward', {0:'1',1:'1',2:'1',3:'1',4:'0',5:'0'}, 'Minimum monthly quote: $0.01'],
  ['zero cost', {0:'0',4:'0'}, 'Minimum monthly quote: $0.00'],
  ['fractional dollars', {0:'0',4:'1.01',5:'25'}, 'Minimum monthly quote: $1.35'],
  ['maximum margin', {0:'0',4:'1',5:'99.99'}, 'Minimum monthly quote: $10000.00'],
  ['invalid crew', {1:'0'}, /crew must be positive/],
  ['invalid margin', {5:'100'}, /margin below 100%/],
  ['invalid precision', {3:'1.001'}, /at most two decimal places/],
  ['missing visits', {0:''}, /valid nonnegative/],
  ['unsafe amount', {4:'90071992547410'}, /too large/]
]) test(name, () => {
  const values = base.map((v,i) => changes[i] ?? v);
  const actual = submit(values);
  if (typeof expected === 'string') assert.equal(actual, expected);
  else assert.match(actual, expected);
});
