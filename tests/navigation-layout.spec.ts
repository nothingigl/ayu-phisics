import {test,expect} from '@playwright/test';
import {projects} from '../src/projects/catalog';
import {dictionaries} from '../src/i18n';
import {projectExperimentNotes} from '../src/i18n/project-links';
import {contrastFailures} from './helpers/contrast';

test.beforeEach(async({page})=>{const errors:string[]=[];(page as any).uiErrors=errors;page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});});
test.afterEach(async({page})=>expect((page as any).uiErrors).toEqual([]));

test('ellipsis filters work at every width with keyboard, outside dismissal and preserved selection',async({page},info)=>{
 for(const width of [360,1440])for(const lang of ['kk','ru','en'] as const){
  await page.setViewportSize({width,height:900});await page.goto('/#/experiments');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  const t=dictionaries[lang],toggle=page.getByRole('button',{name:t.filters,exact:true}),content=page.locator('.filter-content');
  await expect(toggle).toBeVisible();await expect(content).toBeHidden();const r=(await toggle.boundingBox())!;expect(r.width).toBeGreaterThanOrEqual(44);expect(r.height).toBeGreaterThanOrEqual(44);
  await toggle.focus();await page.keyboard.press('Enter');await expect(content).toBeVisible();
  await page.locator('.filters').getByRole('button',{name:new RegExp(t.hydro)}).click();await expect(page.locator('.experiment-card')).toHaveCount(2);
  await page.keyboard.press('Escape');await expect(content).toBeHidden();await expect(toggle).toBeFocused();
  await toggle.click();await expect(page.locator('.filters button.active')).toContainText(t.hydro);await page.getByRole('searchbox').click();await expect(content).toBeHidden();
  for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();await toggle.click();expect(await contrastFailures(page)).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);if(lang==='ru')await page.screenshot({path:info.outputPath('filters-'+width+'-'+theme+'.png')});await page.keyboard.press('Escape');}
 }
});

test('home has a lead experiment and a secondary row; projects explain every experiment link without the removed flow',async({page},info)=>{
 test.setTimeout(120000);
 for(const width of [360,1440])for(const lang of ['kk','ru','en'] as const){
  await page.setViewportSize({width,height:900});await page.goto('/');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  await expect(page.locator('.featured .is-prominent')).toHaveCount(1);await expect(page.locator('.featured-secondary .experiment-card')).toHaveCount(2);await expect(page.locator('.featured-all')).toHaveAttribute('href','#/experiments');
  const lead=(await page.locator('.featured .is-prominent').boundingBox())!,small=(await page.locator('.featured-secondary .experiment-card').first().boundingBox())!;expect(lead.height).toBeGreaterThan(small.height);
  if(width===1440){expect(lead.width).toBeGreaterThan(small.width*2);const boxes=await page.locator('.featured-secondary > *').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top));expect(Math.max(...boxes)-Math.min(...boxes)).toBeLessThan(1);}
  for(const img of await page.locator('.project-card-photo').all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);}
  if(lang==='ru')await page.screenshot({path:info.outputPath('home-'+width+'.png'),fullPage:true});
  for(const p of projects){await page.goto('/#/project/'+p.id);await expect(page.locator('.project-flow')).toHaveCount(0);await expect(page.locator('.project-experiment')).toHaveCount(p.relatedExperiments.length);await expect(page.locator('.project-experiment p')).toHaveText(p.relatedExperiments.map(id=>projectExperimentNotes[lang][p.id][id]));expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);if(lang==='ru'&&p===projects[0])await page.screenshot({path:info.outputPath('project-'+width+'.png'),fullPage:true});}
  await page.locator('.project-experiment a').first().click();await expect(page.locator('canvas')).toBeVisible();
 }
});
