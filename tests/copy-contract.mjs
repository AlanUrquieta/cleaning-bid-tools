// Static regression checks for the free estimate copy feature.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const checks=[/id="copy-estimate"/,
/navigator\.clipboard\.writeText\(summary\)/,
/excludes sales tax/i,
/not available for purchase/i,
/f\.checkValidity\(\)/];
for(const check of checks) assert.match(html,check);
console.log('Five copy and purchase-boundary source checks passed');
