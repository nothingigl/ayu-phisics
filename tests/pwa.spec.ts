import {test,expect} from '@playwright/test';
test('first visit caches unopened experiments and all routes work after offline reload',async({page,context})=>{
 test.setTimeout(90000);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
 const cache=await page.evaluate(async()=>{const name=(await caches.keys()).find(n=>n.startsWith('physicsmind-cache-'))!;return (await (await caches.open(name)).keys()).map(r=>r.url);});
 expect(cache.filter(url=>url.endsWith('.js')).length).toBeGreaterThan(20);
 const manifest=await (await page.request.get('/manifest.json')).json();
 expect(manifest.display).toBe('standalone');expect(manifest.icons).toHaveLength(2);
 for(const icon of manifest.icons)expect((await page.request.get('/'+icon.src)).ok()).toBe(true);
 await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('en');
 await page.locator('.theme-toggle').click();
 await context.setOffline(true);
 await page.reload();
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await expect(page.getByRole('combobox',{name:'Тіл / Язык / Language'})).toHaveValue('en');
 for(const id of [1,3,4,6,7,8,9,10,11,12,13,15,17,18,19,20,21,22]){
   await page.goto('/#/experiment/'+id);
   await expect(page.locator('canvas')).toBeVisible();
   await expect(page.locator('.workspace-controls')).toBeVisible();
 }
 for(const path of ['experiments','projects','about']){await page.goto('/#/'+path);await expect(page.locator('h1')).toBeVisible();}
 await expect(page.locator('body')).not.toContainText('404');
 expect(errors).toEqual([]);
});
test('install action is translated, compact, and hides after installation',async({page},info)=>{
 await page.setViewportSize({width:360,height:800});await page.goto('/');
 await page.evaluate(()=>window.dispatchEvent(Object.assign(new Event('beforeinstallprompt',{cancelable:true}),{
   prompt:()=>Promise.resolve(),userChoice:Promise.resolve({outcome:'accepted'})
 })));
 const button=page.locator('.pwa-install-button');
 for(const [lang,name] of [['kk','Қосымшаны орнату'],['ru','Установить приложение'],['en','Install App']]){
  await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  await expect(button).toHaveAccessibleName(name);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360);
  expect((await button.boundingBox())!.width).toBeGreaterThanOrEqual(44);
 }
 await page.screenshot({path:info.outputPath('install-360.png')});
 await page.locator('.theme-toggle').click();
 await page.screenshot({path:info.outputPath('install-360-dark.png')});
 await page.setViewportSize({width:1440,height:900});
 await page.screenshot({path:info.outputPath('install-1440-dark.png')});
 await button.focus();await page.keyboard.press('Enter');await expect(button).toHaveCount(0);
});
test('iOS install hint is dismissible and stays inside the mobile viewport',async({browser},info)=>{
 const context=await browser.newContext({viewport:{width:360,height:800},userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'});
 const page=await context.newPage();
 try{
 await page.goto('/');
 await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('ru');
 await page.locator('.pwa-install-button').click();
 await expect(page.locator('.pwa-install-hint')).toContainText('Поделиться');
 const hint=(await page.locator('.pwa-install-hint').boundingBox())!;
 expect(hint.x).toBeGreaterThanOrEqual(0);expect(hint.x+hint.width).toBeLessThanOrEqual(360);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360);
 await page.screenshot({path:info.outputPath('ios-hint-360.png')});
 await page.getByRole('button',{name:'Закрыть',exact:true}).click();
 await expect(page.locator('.pwa-install-hint')).toHaveCount(0);
 }finally{await context.close();}
});
