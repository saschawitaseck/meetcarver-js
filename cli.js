#!/usr/bin/env node
import {createClient} from './index.js';
const args=process.argv.slice(2);
const sandbox=args[0]==='--sandbox';
if(sandbox)args.shift();
const api=createClient({sandbox});
const help=`meetcarver [--sandbox] search <public topic>
meetcarver [--sandbox] guide <slug>
meetcarver [--sandbox] fee <US cents before tax> <carver|owner> <first|later> <standard|january>
The January rate applies to owners who start by January 31, 2027 and stay. Do not send customer records.`;
async function execute([command,...values]){
 if(!command||command==='--help')return console.log(help);
 if(command==='search')return api.search(values.join(' '));
 if(command==='guide'&&values.length===1)return api.guide(values[0]);
 if(command==='fee'&&values.length===4){
  const [amount,booked,job,rate]=values;
  if(/^\d+$/.test(amount)&&['carver','owner'].includes(booked)&&['first','later'].includes(job)&&['standard','january'].includes(rate))
   return api.estimate({amount_cents:Number(amount),booked_by_carver:booked==='carver',first_job:job==='first',started_by_january_31:rate==='january'});
 }
 throw new Error(help);
}
try{const result=await execute(args);if(result)console.log(JSON.stringify(result,null,2))}
catch(e){console.error(e.message);process.exitCode=1}
