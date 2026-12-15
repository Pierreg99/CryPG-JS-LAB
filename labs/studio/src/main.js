import './style.css';
const labs={react:()=>import('./react.js'),vue:()=>import('./vue.js'),svelte:()=>import('./svelte.js'),angular:()=>import('./angular.js'),monaco:()=>import('./monaco.js'),three:()=>import('./three.js')};
const workspace=document.querySelector('#workspace'),status=document.querySelector('#status');let dispose=()=>{},busy=false;
for(const b of document.querySelectorAll('[data-lab]'))b.addEventListener('click',async()=>{if(busy)return;busy=true;for(const x of document.querySelectorAll('[data-lab]'))x.disabled=true;try{await dispose();dispose=()=>{};workspace.replaceChildren();status.textContent='Loading '+b.dataset.lab;const mod=await labs[b.dataset.lab]();dispose=await mod.mount(workspace)??(()=>{});status.textContent='Ready: '+b.dataset.lab;}catch(e){status.textContent='Unavailable: '+String(e.message);}finally{busy=false;for(const x of document.querySelectorAll('[data-lab]'))x.disabled=false;}});
window.addEventListener('pagehide',()=>{void dispose();});
