import {createApp,h,ref} from 'vue';
export function mount(el){const app=createApp({setup(){const n=ref(0);return ()=>h('button',{onClick:()=>n.value++},'Vue count: '+n.value);}});app.mount(el);return ()=>app.unmount();}
