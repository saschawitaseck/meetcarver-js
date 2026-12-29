import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createClient} from './index.js';
import {execFileSync} from 'node:child_process';
const job={amount_cents:600000,booked_by_carver:true,first_job:false,started_by_january_31:false};
test('limits inputs to public fields',()=>{
 const api=createClient();
 for(const x of [{...job,amount_cents:-1},{...job,email:'example'},{...job,first_job:'false'},{}])assert.throws(()=>api.estimate(x));
 assert.throws(()=>api.guide('../app'));
 assert.throws(()=>api.search(' '));
});
test('sandbox and public clients use the same schema',async t=>{
 const calls=[];
 t.mock.method(globalThis,'fetch',async(url,init)=>{calls.push([url,init]);return Response.json({ok:true})});
 const api=createClient({sandbox:true});
 await api.search('job price');await api.guide('pricing');await createClient().estimate(job);
 assert.equal(calls[0][0],'https://meetcarver.com/sandbox/api/guides?query=job%20price');
 assert.equal(calls[1][0],'https://meetcarver.com/sandbox/api/guides/pricing');
 assert.equal(calls[2][0],'https://meetcarver.com/api/fees');
 assert.deepEqual(JSON.parse(calls[2][1].body),job);
});
test('error messages',async t=>{
 t.mock.method(globalThis,'fetch',async()=>Response.json({error:{message:'Bad input'}},{status:400}));
 await assert.rejects(createClient().guide('missing'),/Bad input/);
});
test('CLI validates all rate flags',()=>{
 assert.match(execFileSync(process.execPath,['cli.js','--help']).toString(),/January 31, 2027/);
 assert.throws(()=>execFileSync(process.execPath,['cli.js','fee','600000','owner','later','unknown'],{stdio:'pipe'}));
});
