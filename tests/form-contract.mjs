// Static form contract regression. Run: node tests/form-contract.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const verify=h=>{const tags=[...h.matchAll(/<input\b[^>]*>/g)].map(m=>m[0]);const ids=tags.map(t=>t.match(/\bid="([^"]+)"/)?.[1]);return [ids.length===7,new Set(ids).size===7,ids.every(Boolean),tags.every(t=>/\brequired\b/.test(t)&&/\bmin=/.test(t)&&/\bmax=/.test(t)),ids.every(id=>h.includes("'"+id+"'")),h.includes('aria-live="polite"'),h.includes('role="status"')]};
const checks=verify(html);
assert.ok(checks.every(Boolean),'form contract');
assert.ok(verify(html.replace('id="speed"','id="area"')).some(x=>!x),'duplicate ID negative control');
console.log(checks.length+' form checks and negative control passed');
