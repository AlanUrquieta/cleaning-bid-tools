// Static privacy and support contract. Run: node tests/privacy-support.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const files=Object.fromEntries(['index.html','walkthrough.html'].map(p=>[p,readFileSync(new URL('../public/'+p,import.meta.url),'utf8')]));
const verify=f=>Object.entries(f).filter(([p])=>p.endsWith(".html")).flatMap(([p,h])=>[...h.matchAll(/mailto:([^"']+)/g)].map(m=>m[1]==="cleaningbidtools@gmail.com").concat([!/<(?:script|iframe)\b[^>]*\bsrc\s*=\s*["']https?:/i.test(h),!/<form\b[^>]*\baction\s*=/i.test(h)]));
const checks=verify(files);
assert.ok(checks.length && checks.every(Boolean),'support and privacy contract');
assert.ok(!verify({...files,'index.html':files['index.html'].replace('mailto:cleaningbidtools@gmail.com','mailto:wrong@example.com')}).every(Boolean),'negative control');
console.log(checks.length+' static support/privacy checks and negative control passed');
