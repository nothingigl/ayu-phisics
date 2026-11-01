import {test,expect} from '@playwright/test';
import {projects} from '../src/projects/catalog';

test('removed home blocks stay absent and all remaining projects have working photos',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
 for(const width of [360,1440])for(const lang of ['kk','ru','en']){
  await page.setViewportSize({width,height:900});await page.goto('/#/experiment/7');await expect(page.locator('canvas')).toBeVisible();await page.goto('/');
  await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  await expect(page.locator('.resume-panel,.disciplines,.action-guide,.how')).toHaveCount(0);
  await expect(page.locator('.featured .experiment-card')).toHaveCount(3);
  await expect(page.locator('.featured-projects .project-card-photo')).toHaveCount(3);
  for(const img of await page.locator('.featured-projects .project-card-photo').all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);}
  await page.evaluate(()=>window.scrollTo(0,0));
  for(const theme of ['light','dark']){
   if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
   if(lang==='kk')await page.screenshot({path:info.outputPath('home-'+width+'-'+theme+'.png'),fullPage:true});
  }
  await page.goto('/#/projects');await expect(page.locator('.project-card')).toHaveCount(5);await expect(page.locator('.project-card-photo')).toHaveCount(5);
  for(const img of await page.locator('.project-card-photo').all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);}
  const links=await page.locator('.project-card a').evaluateAll(els=>els.map(el=>el.getAttribute('href')));expect(links).toEqual(projects.map(p=>'#/project/'+p.id));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
  if(lang==='kk')await page.screenshot({path:info.outputPath('projects-'+width+'.png'),fullPage:true});
 }
 for(const id of ['physics-lab','sorting-arm','mini-wind-tunnel','solar-angle']){await page.goto('/#/project/'+id);await expect(page.locator('.project-detail')).toHaveCount(0);await expect(page.locator('main.empty h1')).toBeVisible();}
 expect(errors).toEqual([]);
});
