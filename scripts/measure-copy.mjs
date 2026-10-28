import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
const stage=process.argv[2]||'after',server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173','--strictPort'],{windowsHide:true,stdio:'ignore'});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:4173')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({channel:'chrome'});const page=await browser.newPage({viewport:{width:1440,height:900}}),rows=[];
 const routes=['/','/experiments','/projects','/about','/project/sensor-gripper-robot','/project/mini-wind-tunnel',...[1,3,4,6,7,8,9,10,11,12,13,15,17,18,19,20,21,22].map(id=>'/experiment/'+id)];
 await mkdir('docs/screenshots/compact',{recursive:true});
 for(const route of routes){
  await page.goto('http://127.0.0.1:4173/#'+route);await page.locator('h1').waitFor();await page.waitForTimeout(100);
  const data=await page.locator('main').evaluate(main=>{const walk=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);let node,text='';while(node=walk.nextNode()){const el=node.parentElement;if(el?.checkVisibility()&&!el.closest('.sr-only'))text+=' '+node.textContent;}return {words:text.trim().split(/\s+/).length,height:Math.round(main.getBoundingClientRect().height)};});
  rows.push({route,...data});
  if(['/','/project/sensor-gripper-robot','/experiment/20','/experiment/15','/experiment/22'].includes(route))await page.screenshot({path:'docs/screenshots/compact/'+stage+'-'+route.replaceAll('/','-')+'.png',fullPage:true});
 }
 await writeFile('docs/copy-'+stage+'.json',JSON.stringify(rows,null,2));console.log(JSON.stringify(rows));
}finally{await browser?.close();server.kill();}
