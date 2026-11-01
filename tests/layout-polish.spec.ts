import {test,expect} from '@playwright/test';
import {projects} from '../src/projects/catalog';
import {extensionDictionaries} from '../src/i18n/extension';
import {contrastFailures} from './helpers/contrast';

test.beforeEach(async({page})=>{const errors:string[]=[];(page as any).layoutErrors=errors;page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});});
test.afterEach(async({page})=>expect((page as any).layoutErrors).toEqual([]));

test('project photos are larger with a separate smaller heading and no project guide',async({page},info)=>{
 for(const width of [360,1440])for(const lang of ['kk','ru','en']){
  await page.setViewportSize({width,height:900});await page.goto('/');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  for(const p of projects){
   await page.goto('/#/project/'+p.id);await expect(page.locator('.project-full-details,.project-section')).toHaveCount(0);
   const title=page.locator('h1'),photo=page.locator('.project-photo img');await expect.poll(()=>photo.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);
   expect(await title.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeLessThanOrEqual(40);
   const h=(await title.boundingBox())!,b=(await photo.boundingBox())!;if(width===1440){expect(b.width).toBeGreaterThan(600);expect(h.x+h.width).toBeLessThanOrEqual(b.x-20);}else expect(b.y).toBeGreaterThan(h.y+h.height);
   for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);if(lang==='ru'&&p.id==='front-platform-rover')await page.screenshot({path:info.outputPath('project-'+width+'-'+theme+'.png'),fullPage:true});}
  }
 }
});

test('circuit controls sit beside display-only readings and the three information panels share a row',async({page},info)=>{
 for(const width of [360,1440])for(const lang of ['kk','ru','en'] as const){
  const m=extensionDictionaries[lang].common;await page.setViewportSize({width,height:900});await page.goto('/#/experiment/15');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  await page.getByRole('combobox',{name:m.preset,exact:true}).selectOption('5');const canvas=await page.locator('canvas').elementHandle();
  const panel=page.locator('.workspace-controls'),readings=page.locator('.circuit-indicators');await expect(readings.locator('button,input,select,summary')).toHaveCount(0);await expect(page.locator('.readings,.concept-diagram')).toHaveCount(0);
  const a=(await panel.boundingBox())!,b=(await readings.boundingBox())!;if(width===1440){expect(Math.abs(a.height-b.height)).toBeLessThan(2);expect(a.height).toBeLessThanOrEqual(480);expect(Math.abs(a.y-b.y)).toBeLessThan(1);expect(b.x).toBeGreaterThanOrEqual(a.x+a.width+16);}else expect(b.y).toBeGreaterThanOrEqual(a.y+a.height);
  await page.locator('.circuit-transport .primary').click();await expect(page.locator('.lamp-status')).toHaveAttribute('data-lamp-state','on');await page.locator('.circuit-transport .primary').click();const values=await readings.innerText(),time=await page.locator('.timer').innerText();
  await panel.locator(':scope > summary').click();await expect(readings).toBeVisible();expect(await readings.innerText()).toBe(values);await panel.locator(':scope > summary').click();
  const summaries=page.locator('.experiment-info > details > summary');await expect(summaries).toHaveCount(3);if(width===1440){const tops=await summaries.evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top));expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(1);}
  for(const summary of await summaries.all()){if(await summary.getAttribute('aria-expanded')!=='true'){await summary.focus();await page.keyboard.press('Enter');}await expect(summary).toHaveAttribute('aria-expanded','true');}
  await expect(page.locator('.circuit-quick-guide li')).toHaveCount(3);expect((await page.locator('.circuit-quick-guide').innerText()).length).toBeLessThan(650);
  for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);expect(await readings.innerText()).toBe(values);await expect(page.locator('.timer')).toHaveText(time);expect(await canvas!.evaluate(el=>el.isConnected)).toBe(true);if(lang==='ru')await page.screenshot({path:info.outputPath('circuit-'+width+'-'+theme+'.png'),fullPage:true});}
 }
});
