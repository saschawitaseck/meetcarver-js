/** Public guides and estimates only. No account data or credentials. */
export function createClient({sandbox=false}={}){
 const root='https://meetcarver.com'+(sandbox?'/sandbox':'')+'/api/';
 async function read(route,data){
  const res=await fetch(root+route,{method:data?'POST':'GET',headers:{Accept:'application/json',...(data?{'Content-Type':'application/json'}:{})},body:data?JSON.stringify(data):undefined,credentials:'omit',redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!res.headers.get('content-type')?.includes('application/json'))throw new Error('Expected JSON from Carver. Check the API URL.');
  const result=await res.json();
  if(!res.ok)throw new Error(result.error?.message||('Carver returned HTTP '+res.status));
  return result;
 }
 return Object.freeze({
  search(query){
   if(typeof query!=='string'||!query.trim()||query.length>500)throw new TypeError('Supply a short public topic.');
   return read('guides?query='+encodeURIComponent(query));
  },
  guide(slug){
   if(!/^[a-z0-9-]{1,120}$/.test(slug)||typeof slug!=='string')throw new TypeError('Use one guide slug, such as pricing.');
   return read('guides/'+slug);
  },
  estimate(job){
   const flags=['booked_by_carver','first_job','started_by_january_31'];
   if(!job||!Number.isSafeInteger(job.amount_cents)||job.amount_cents<0||job.amount_cents>100000000000||flags.some(k=>typeof job[k]!=='boolean')||Object.keys(job).some(k=>k!=='amount_cents'&&!flags.includes(k)))throw new TypeError('Supply amount_cents and all three Boolean pricing flags only.');
   const {amount_cents,booked_by_carver,first_job,started_by_january_31}=job;
   return read('fees',{amount_cents,booked_by_carver,first_job,started_by_january_31});
  }
 });
}
