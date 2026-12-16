// Free-site static smoke test. Run from repository root: node tests/site-smoke.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
function verify(files){const base="https://cleaning-bid-tools.agurquieta.workers.dev";const checks=[];const check=(name,ok)=>checks.push({name,ok:!!ok});for(const p of ["index.html","walkthrough.html"]){const h=files[p];check(p+" title",/<title>[^<]+<\/title>/.test(h));check(p+" description",/<meta name="description" content="[^"]+"/.test(h));for(const m of h.matchAll(/href="(\/[^"]*)"/g))check(p+" link "+m[1],Object.hasOwn(files,m[1].slice(1)||"index.html"));}for(const m of files["sitemap.xml"].matchAll(/<loc>([^<]+)<\/loc>/g)){check("sitemap "+m[1],m[1].startsWith(base+"/")&&Object.hasOwn(files,m[1].slice(base.length+1)||"index.html"));}check("robots sitemap",files["robots.txt"].includes("Sitemap: "+base+"/sitemap.xml"));check("estimator module",files["index.html"].includes("from './estimate.mjs'")&&files["estimate.mjs"].includes("export"));return checks;}
const files=Object.fromEntries(["index.html","walkthrough.html","sitemap.xml","robots.txt","estimate.mjs"].map(p=>[p,readFileSync(new URL('../public/'+p,import.meta.url),'utf8')]));
const checks=verify(files);
for(const c of checks) assert.ok(c.ok,c.name);
assert.ok(verify({...files,'walkthrough.html':files['walkthrough.html'].replace('href="/"','href="/missing.html"')}).some(c=>!c.ok),'negative control');
console.log(`${checks.length} static checks and negative control passed`);
