const {app,BrowserWindow,session,protocol,net}=require('electron');const path=require('node:path');const {pathToFileURL}=require('node:url');
protocol.registerSchemesAsPrivileged([{scheme:'jsom',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true}}]);
const smoke=process.argv.includes('--js-om-smoke');
app.whenReady().then(async()=>{
 const root=path.resolve(__dirname,'dist');
 protocol.handle('jsom',request=>{
  try{const u=new URL(request.url);if(u.hostname!=='studio'||request.method!=='GET')return new Response('Denied',{status:403});const file=path.resolve(root,'.'+decodeURIComponent(u.pathname==='/'?'/index.html':u.pathname));if(!file.startsWith(root+path.sep))return new Response('Denied',{status:403});return net.fetch(pathToFileURL(file).href);}catch{return new Response('Bad request',{status:400});}
 });
 session.defaultSession.setPermissionRequestHandler((_w,_p,cb)=>cb(false));session.defaultSession.setPermissionCheckHandler(()=>false);
 const win=new BrowserWindow({show:!smoke,width:1100,height:800,webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true}});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',e=>e.preventDefault());
 await win.loadURL('jsom://studio/');
 if(smoke){const deadline=Date.now()+15000;await win.webContents.executeJavaScript("document.querySelector('[data-lab=react]').click()");let ready=false;
 while(Date.now()<deadline){ready=await win.webContents.executeJavaScript("document.querySelector('#status')?.textContent==='Ready: react' && !!document.querySelector('#workspace button')");if(ready)break;await new Promise(r=>setTimeout(r,100));}
 if(!ready)throw Error('Electron renderer not ready');await win.webContents.executeJavaScript("document.querySelector('#workspace button').click()");await new Promise(r=>setTimeout(r,300));
 if(!await win.webContents.executeJavaScript("document.querySelector('#workspace button')?.textContent==='React count: 1' && typeof require==='undefined'"))throw Error('Electron counter or isolation check failed');
 const prefs=win.webContents.getLastWebPreferences();if(!prefs.sandbox||!prefs.contextIsolation||prefs.nodeIntegration)throw Error('Renderer security preferences failed');
 console.log('Electron native bundle renderer and counter passed; sandbox enabled');app.exit(0);}
}).catch(e=>{console.error(e);app.exit(1);});
app.on('window-all-closed',()=>app.quit());
