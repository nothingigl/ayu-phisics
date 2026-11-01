import {test,expect} from '@playwright/test';
import {catalogueIds} from '../src/experiments/routes';
import {titles} from '../src/experiments/catalog';
import {contrastFailures} from './helpers/contrast';

test.beforeEach(async({page})=>{const errors:string[]=[];(page as any).dashboardErrors=errors;page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});});
test.afterEach(async({page})=>expect((page as any).dashboardErrors).toEqual([]));

test('all eighteen dashboards have equal desktop panels, display-only readings and three information disclosures',async({page},info)=>{
 test.setTimeout(180000);
 for(const width of [360,768,1440])for(const lang of ['kk','ru','en'] as const){
  await page.setViewportSize({width,height:900});await page.goto('/');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  for(const id of catalogueIds){
   await page.goto('/#/experiment/'+id);await expect(page.locator('h1')).toHaveText(titles[lang][id-1]);
   const controls=page.locator('.workspace-controls'),readings=page.locator('.instrument-panel,.circuit-indicators'),scene=page.locator('.scene-panel');
   await expect(readings).toHaveCount(1);await expect(readings.locator('button,input,select,summary')).toHaveCount(0);expect(await readings.locator('.reading').count()).toBeGreaterThan(0);
   const c=(await controls.boundingBox())!,r=(await readings.boundingBox())!,s=(await scene.boundingBox())!;expect(c.y).toBeGreaterThanOrEqual(s.y+s.height-1);
   if(width===1440){expect(Math.abs(c.y-r.y)).toBeLessThan(1);expect(Math.abs(c.height-r.height)).toBeLessThan(2);expect(c.height).toBeLessThanOrEqual(480);expect(r.x).toBeGreaterThanOrEqual(c.x+c.width+16);}else expect(r.y).toBeGreaterThanOrEqual(c.y+c.height);
   const summaries=page.locator('.experiment-info > details > summary');await expect(summaries).toHaveCount(3);expect(await page.locator('.experiment-info > details').evaluateAll(els=>els.every(el=>parseFloat(getComputedStyle(el).borderTopWidth)>=1))).toBe(true);await expect(page.locator('.concept-diagram')).toHaveCount(0);
   if(width===1440){const tops=await page.locator('.experiment-info > details').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top));expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(1);}
   for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);if(lang==='ru'&&[1,9,17,20,22].includes(id)&&width!==768)await page.screenshot({path:info.outputPath('dashboard-'+width+'-'+id+'-'+theme+'.png'),fullPage:true});}
   const applications=summaries.nth(1);await applications.click();await expect(page.locator('.application-card')).toHaveCount(3);await applications.click();
  }
 }
});

test('folding, theme and language preserve every paused scene and leave readings accessible',async({page})=>{
 test.setTimeout(120000);await page.setViewportSize({width:1440,height:900});
 for(const id of catalogueIds){
  await page.goto('/#/experiment/'+id);await expect(page.locator('h1')).toHaveText(titles.kk[id-1]);const canvas=await page.locator('canvas').elementHandle();
  const transport=page.locator(id===15?'.circuit-transport .primary':id>=19&&id<=21?'.magnetic-transport .primary':id===22?'.pulley-start':'.transport .primary');
  if(![17,18,19].includes(id)){await transport.click();await expect(page.locator('.timer')).not.toContainText('0.00');await transport.click();}
  const values=await page.locator('.reading strong').allTextContents(),time=await page.locator('.timer').allTextContents();
  const toggle=page.locator('.workspace-controls > summary');await toggle.click();await expect(page.locator('.instrument-panel,.circuit-indicators')).toBeVisible();await toggle.click();
  await page.locator('.theme-toggle').click();await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('en');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('kk');
  expect(await page.locator('.reading strong').allTextContents()).toEqual(values);expect(await page.locator('.timer').allTextContents()).toEqual(time);expect(await canvas!.evaluate(el=>el.isConnected)).toBe(true);
  for(const summary of await page.locator('.experiment-info > details > summary').all()){await summary.focus();await page.keyboard.press('Enter');await expect(summary).toHaveAttribute('aria-expanded','true');await page.keyboard.press('Enter');}
  expect(await page.locator('.reading strong').allTextContents()).toEqual(values);
 }
});
