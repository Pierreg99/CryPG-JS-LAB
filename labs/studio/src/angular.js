// JIT teaching example only; not a production AOT/CSP build.
import 'zone.js';import '@angular/compiler';import {Component,signal} from '@angular/core';import {bootstrapApplication} from '@angular/platform-browser';
class Counter {n=signal(0);}
Component({selector:'crypg-angular',standalone:true,template:'<button (click)="n.set(n()+1)">Angular count: {{n()}}</button>'})(Counter);
export async function mount(el){const host=document.createElement('crypg-angular');el.append(host);const app=await bootstrapApplication(Counter);return ()=>app.destroy();}
