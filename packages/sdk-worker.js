// No dynamic loading, eval, network access or file access operations are exposed.
let raw='';for await(const chunk of process.stdin){raw+=chunk;if(Buffer.byteLength(raw)>16384)process.exit(2);}
try{const {action,input}=JSON.parse(raw);let value;
 if(action==='echo'){if(typeof input!=='string'||input.length>2000)throw Error();value=input;}
 else if(action==='sum'){if(!Array.isArray(input)||input.length>100||!input.every(Number.isFinite))throw Error();value=input.reduce((a,b)=>a+b,0);if(!Number.isFinite(value))throw Error();}
 else throw Error();
 process.stdout.write(JSON.stringify({value}));
}catch{process.exitCode=2;}
