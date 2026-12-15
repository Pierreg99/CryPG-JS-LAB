import {chromium} from 'playwright-core';import assert from 'node:assert/strict';
// Run against locally started preview; intentionally no SwiftShader fallback flags.
const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',headless:true});
try{const p=await b.newPage();await p.goto('http://127.0.0.1:4173/');const gpu=await p.evaluate(()=>{const gl=document.createElement('canvas').getContext('webgl2');if(!gl)return null;const x=gl.getExtension('WEBGL_debug_renderer_info');return x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):null;});
 assert.ok(gpu,'Unmasked renderer unavailable');assert.ok(!/swiftshader|llvmpipe|softpipe|software|basic render|warp/i.test(gpu),'Software renderer: '+gpu);
 await p.locator('[data-lab="three"]').click();await p.getByText('Ready: three',{exact:true}).waitFor();await p.waitForFunction(()=>Number(document.querySelector('canvas')?.dataset.frames)>30);
 console.log('Candidate hardware WebGL evidence:',gpu,'; verify device and driver provenance separately');
}finally{await b.close();}
