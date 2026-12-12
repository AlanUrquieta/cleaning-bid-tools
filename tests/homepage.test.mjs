// Run from repository root: node --test tests/homepage.test.mjs
// Static integration checks, not a browser or deployment test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {estimate} from '../public/estimate.mjs';
const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
test('default example agrees with estimator',()=>{
 const e=estimate({area:5000,speed:2500,visits:3,labor:25,supplies:100,overhead:50,margin:20});
 assert.equal(e.hours,26);assert.equal(e.cost,800);assert.equal(e.quote,1000);
 assert.equal(e.profit,200);assert.equal(e.annual,12000);
});
test('copy button does not submit form and has status feedback',()=>{
 assert.match(html,/<button type="button" id="copy-estimate">/);
 assert.match(html,/<span id="copy-status" role="status">/);
});
test('copy handler validates before writing and handles rejection',()=>{
 const handler=html.split("copy.addEventListener('click',")[1];
 assert.ok(handler);
 assert.ok(handler.indexOf('if(!f.checkValidity())')>=0);
 assert.ok(handler.indexOf('if(!f.checkValidity())')<handler.indexOf('navigator.clipboard.writeText'));
 assert.ok(handler.includes('catch{status.textContent='));
});
test('sales remain disabled',()=>assert.ok(html.includes('not available for purchase')));
