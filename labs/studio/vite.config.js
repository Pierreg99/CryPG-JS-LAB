import {defineConfig} from 'vite';import {compile} from 'svelte/compiler';
export default defineConfig({base:'./',plugins:[{name:'js-om-svelte',enforce:'pre',transform(code,id){if(id.endsWith('.svelte'))return compile(code,{filename:id,generate:'client',css:'injected'}).js;}}],server:{host:'127.0.0.1'},preview:{host:'127.0.0.1'},build:{target:'es2022'}});
