export async function runTasks(tasks,{limit=10,signal}={}){
 if(!Array.isArray(tasks)||!Number.isSafeInteger(limit)||limit<1||limit>100||tasks.length>limit)throw new RangeError('Task budget');
 const result=[];for(const task of tasks){signal?.throwIfAborted();if(typeof task.run!=='function')throw new TypeError('Invalid task');result.push({name:task.name,result:await task.run(signal)});signal?.throwIfAborted();}return result;
}
export function dueJobs(jobs,now=Date.now()){if(!Array.isArray(jobs)||jobs.length>100||!Number.isFinite(now))throw new RangeError('Invalid schedule');return jobs.filter(j=>Number.isFinite(j.at)&&j.at<=now).sort((a,b)=>a.at-b.at);}
