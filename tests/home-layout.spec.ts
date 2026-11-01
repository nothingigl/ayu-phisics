import {test,expect} from '@playwright/test';
import {compactDictionaries} from '../src/i18n/compact';
import {contrastFailures} from './helpers/contrast';

test('home sections have breathing room and a translated accessible about section',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
 for(const width of [360,1440])for(const lang of ['kk','ru','en'] as const){
  await page.setViewportSize({width,height:900});await page.goto('/');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  const c=compactDictionaries[lang];await expect(page.locator('#home-about-title')).toHaveText(c.homeAboutTitle);await expect(page.locator('.home-about p')).toHaveText(c.homeAboutSummary);expect(c.homeAboutSummary.length).toBeLessThan(c.homeAboutText.length/3);
  const boxes=await page.locator('.home-page > section').evaluateAll(els=>els.map(el=>{const r=el.getBoundingClientRect();return{top:r.top,bottom:r.bottom,left:r.left,right:r.right}}));
  expect(boxes).toHaveLength(4);for(let i=1;i<boxes.length;i++){expect(boxes[i].top-boxes[i-1].bottom).toBeGreaterThanOrEqual(width===360?48:64);expect(boxes[i].left).toBe(boxes[0].left);expect(boxes[i].right).toBe(boxes[0].right);}
  for(const theme of ['light','dark']){
   if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);
   for(const img of await page.locator('.project-card-photo').all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);}
   if(lang==='ru')await page.screenshot({path:info.outputPath('home-'+width+'-'+theme+'.png'),fullPage:true});
  }
  const link=page.locator('.home-about a');await expect(link).toHaveAccessibleName(c.homeAboutLink);await link.focus();await expect(link).toBeFocused();const b=(await link.boundingBox())!;expect(b.width).toBeGreaterThanOrEqual(44);expect(b.height).toBeGreaterThanOrEqual(44);
  await page.keyboard.press('Enter');await expect(page).toHaveURL(/#\/about$/);await expect(page.locator('.about-page h1')).toHaveText(c.homeAboutTitle);await expect(page.locator('.about-page .about-copy p')).toHaveText(c.homeAboutText.split('\n\n'));
  await expect(page.locator('.about-page .illustration,.about-page details')).toHaveCount(0);
  if(lang==='ru')await page.screenshot({path:info.outputPath('about-'+width+'.png'),fullPage:true});
 }
 expect(errors).toEqual([]);
});
