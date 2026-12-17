// Canonical URLs must match the sitemap. Run: node tests/canonical.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const base="https://cleaning-bid-tools.agurquieta.workers.dev";
const verify=(files)=>{const locs=[...files["public/sitemap.xml"].matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);return ["index.html","walkthrough.html"].map(p=>{const h=files["public/"+p],url=base+"/"+(p==="index.html"?"":p);const matches=[...h.matchAll(/<link rel="canonical" href="([^"]+)">/g)];return matches.length===1&&matches[0][1]===url&&locs.filter(x=>x===url).length===1;});};
const files=Object.fromEntries(['public/index.html','public/walkthrough.html','public/sitemap.xml'].map(p=>[p,readFileSync(new URL('../'+p,import.meta.url),'utf8')]));
assert.ok(verify(files).every(Boolean),'canonical and sitemap agreement');
assert.equal(verify({...files,'public/index.html':files['public/index.html'].replace(base+'/">',base+'/wrong">')})[0],false,'negative control');
console.log('Two canonical checks and negative control passed');
