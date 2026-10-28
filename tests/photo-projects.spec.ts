import {compactDictionaries} from '../src/i18n/compact';
﻿import {test,expect} from '@playwright/test';
import {photoProjects} from '../src/projects/photo-projects';
import {projects} from '../src/projects/catalog';
import {projectMessages} from '../src/i18n/projects';
import {contrastFailures} from './helpers/contrast';

test('five photographed prototypes retain earlier projects and render compact multilingual pages',async({page},info)=>{
 test.setTimeout(120000);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 for(const width of [360,1440]){
  await page.setViewportSize({width,height:900});await page.goto('/#/projects');
  await expect(page.locator('.project-card')).toHaveCount(projects.length);
  await expect(page.locator('.project-card-photo')).toHaveCount(5);
  for(const project of photoProjects)for(const lang of ['kk','ru','en'] as const){
   await page.goto('/#/project/'+project.id);
   await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
   await expect(page.locator('h1')).toHaveText(project.translations[lang].title);
   await expect(page.locator('.project-notice')).toHaveText(compactDictionaries[lang].prototype);
   const image=page.locator('.project-photo img');await expect(image).toHaveAttribute('alt',project.translations[lang].photoAlt!);
   await expect.poll(()=>image.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===1200)).toBe(true);
   const transparent = await image.evaluate((el:HTMLImageElement)=>{
     const canvas=document.createElement('canvas');canvas.width=el.naturalWidth;canvas.height=el.naturalHeight;
     const c=canvas.getContext('2d')!;c.drawImage(el,0,0);
     return [c.getImageData(0,0,1,1).data[3],getComputedStyle(el).backgroundColor,getComputedStyle(el).borderTopWidth];
   });
   expect(transparent).toEqual([0,'rgba(0, 0, 0, 0)','0px']);
   for(const theme of ['light','dark']){
    if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
    expect(await contrastFailures(page)).toEqual([]);
    if(lang==='kk'&&project.id==='sensor-gripper-robot')await page.screenshot({path:info.outputPath(theme+'-'+width+'-gripper.png'),fullPage:true});
   }
  }
  await page.goto('/#/projects');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('kk');
  await page.screenshot({path:info.outputPath('catalogue-'+width+'.png'),fullPage:true});
 }
 expect(errors).toEqual([]);
});
