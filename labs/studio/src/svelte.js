import {mount as sMount,unmount} from 'svelte';import Counter from './Counter.svelte';
export function mount(el){const component=sMount(Counter,{target:el});return ()=>unmount(component);}
