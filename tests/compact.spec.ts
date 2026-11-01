import {test,expect} from '@playwright/test';
import {compactDictionaries} from '../src/i18n/compact';
import {contrastFailures} from './helpers/contrast';
import {readFileSync} from 'node:fs';
const baseline=JSON.parse(readFileSync('docs/copy-before.json','utf8')) as {route:string;words:number}[];
async function visibleWords(page:import('@playwright/test').Page){return page.locator('main').evaluate(main=>{const walk=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);let node,text='';while(node=walk.nextNode()){const el=node.parentElement;if(el?.checkVisibility()&&!el.closest('.sr-only'))text+=' '+node.textContent;}return text.trim().split(/\s+/).length;});}
test('compact pages reduce visible copy and keep information reachable without resetting the canvas',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const route of ['/','/experiments','/projects','/about','/project/sensor-gripper-robot','/experiment/15','/experiment/17','/experiment/19','/experiment/20','/experiment/21','/experiment/22']){
  await page.goto('/#'+route);await expect(page.locator('h1')).toBeVisible();if(!['/','/about'].includes(route))expect(await visibleWords(page)).toBeLessThan(baseline.find(row=>row.route===route)!.words*.8);
 }
 await page.goto('/#/experiment/20');const canvas=await page.locator('canvas').elementHandle();await page.locator('.magnetic-transport .primary').click();await expect(page.locator('.timer')).not.toContainText('0.00');await page.locator('.magnetic-transport .primary').click();
 const time=await page.locator('.timer').innerText(),readings=await page.locator('.reading strong').allTextContents(),graph=await page.locator('.graph-panel polyline').getAttribute('points');
 const summary=page.locator('.explanation > summary');await expect(summary).toHaveAttribute('aria-expanded','false');await summary.focus();await page.keyboard.press('Enter');await expect(summary).toHaveAttribute('aria-expanded','true');await expect(page.locator('.explanation p').last()).toBeVisible();
 await page.keyboard.press('Enter');expect(await canvas!.evaluate(el=>el.isConnected)).toBe(true);await expect(page.locator('.timer')).toHaveText(time);expect(await page.locator('.reading strong').allTextContents()).toEqual(readings);expect(await page.locator('.graph-panel polyline').getAttribute('points')).toBe(graph);
 await page.goto('/#/project/sensor-gripper-robot');await expect(page.locator('.project-flow li')).toHaveCount(3);const projectGuide=page.locator('.project-full-details > summary');await projectGuide.focus();await page.keyboard.press('Enter');await expect(projectGuide).toHaveAttribute('aria-expanded','true');await expect(page.locator('.project-section-limits')).toBeVisible();expect(errors).toEqual([]);
});
test('visual guides and diagrams remain readable at mobile width in all languages and themes',async({page},info)=>{
 test.setTimeout(120000);const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [360,1440]){await page.setViewportSize({width,height:900});for(const lang of ['kk','ru','en'] as const)for(const route of ['/','/about','/experiment/7','/experiment/15','/experiment/20','/experiment/22','/project/sensor-gripper-robot']){
  await page.goto('/#'+route);await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);await expect(page.locator('h1')).toBeVisible();
  if(route.startsWith('/experiment')){await expect(page.locator('.action-guide')).toHaveCount(0);await expect(page.locator('.concept-diagram')).toBeVisible();await expect(page.locator('canvas')).toBeVisible();}
  for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);if(lang==='kk'&&route==='/experiment/20')await page.screenshot({path:info.outputPath(theme+'-'+width+'-compact.png'),fullPage:true});}
 }
 }expect(errors).toEqual([]);
});
