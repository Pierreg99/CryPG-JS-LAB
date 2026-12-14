import {step} from './game.js';
export function createGameLoop({render,request=globalThis.requestAnimationFrame,cancel=globalThis.cancelAnimationFrame}){
 let position={x:50,y:50},input={x:0,y:0},last=null,id=null;
 const frame=t=>{if(id===null)return;const dt=last===null?0:Math.min(.1,Math.max(0,(t-last)/1000));last=t;position=step(position,input,dt);render({...position});if(id!==null)id=request(frame);};
 return {input(x,y){if(!Number.isFinite(x)||!Number.isFinite(y))throw new TypeError('Invalid input');input={x,y};},start(){if(id===null){last=null;id=request(frame);}},stop(){if(id!==null){cancel(id);id=null;}}};
}
