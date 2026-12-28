// Run from repository root: node --test tests/monthly-quote.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('tools/monthly-quote-calculator.html','utf8');
const ctx={document:{getElementById:()=>({addEventListener(){}})}};
vm.createContext(ctx);
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
const q=ctx.monthlyQuote;
test('README example',()=>assert.equal(q(52,2,90,2000,4000,2500),40000n));
test('rounds fractional cent upward',()=>assert.equal(q(1,1,1,100,0,0),1n));
test('zero costs',()=>assert.equal(q(0,1,0,0,0,0),0n));
test('rejects invalid margin and crew',()=>{assert.throws(()=>q(52,1,60,2000,0,10000));assert.throws(()=>q(52,0,60,2000,0,0));});
test('parses exact cents',()=>{assert.equal(ctx.hundredths('19.99'),1999);assert.throws(()=>ctx.hundredths('1.001'));});
