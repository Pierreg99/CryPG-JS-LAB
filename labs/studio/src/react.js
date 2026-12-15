import React,{useState} from 'react';import {createRoot} from 'react-dom/client';
function Counter(){const [n,set]=useState(0);return React.createElement('button',{onClick:()=>set(n+1)},'React count: '+n);}
export function mount(el){const root=createRoot(el);root.render(React.createElement(Counter));return ()=>root.unmount();}
