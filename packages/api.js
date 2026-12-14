import {runtime} from './runtime.js';
export function route(req){if(req.method!=='GET')return Response.json({error:'Method not allowed'},{status:405,headers:{allow:'GET'}});if(new URL(req.url).pathname==='/health')return Response.json({status:'ok',runtime:runtime()});return Response.json({error:'Not found'},{status:404});}
