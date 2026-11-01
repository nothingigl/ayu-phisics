import {test,expect} from '@playwright/test';
import {contrastFailures} from './helpers/contrast';

test('featured experiments keep one lead card and one readable horizontal row on phones',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
 for(const width of [360,390,430,600,760,1440])for(const lang of ['kk','ru','en']){
  await page.setViewportSize({width,height:900});await page.goto('/');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  const row=page.locator('.featured-secondary'),lead=page.locator('.featured .is-prominent'),items=row.locator(':scope > *');await expect(items).toHaveCount(3);
  const tops=await items.evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top));expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(1);
  const a=(await lead.boundingBox())!,b=(await items.first().boundingBox())!;expect(a.height).toBeGreaterThan(b.height);expect(b.width).toBeGreaterThanOrEqual(220);
  if(width<=760){if(width<=600)expect(await row.evaluate(el=>el.scrollWidth>el.clientWidth)).toBe(true);expect(b.width).toBeLessThan(a.width);}
  for(const theme of ['light','dark']){
   if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);
   if(lang==='ru'&&[360,430,1440].includes(width)){await row.evaluate(el=>el.scrollLeft=0);await page.locator('.featured').screenshot({path:info.outputPath('featured-'+width+'-'+theme+'.png')});}
  }
  const all=row.locator('.featured-all');await all.focus();await expect(all).toBeFocused();await expect.poll(()=>all.evaluate(el=>{const a=el.getBoundingClientRect(),r=el.parentElement!.getBoundingClientRect();return a.right-r.right;})).toBeLessThanOrEqual(1);expect((await all.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.keyboard.press('Enter');await expect(page).toHaveURL(/#\/experiments$/);await expect(page.locator('.experiment-card')).toHaveCount(18);
 }
 expect(errors).toEqual([]);
});

test('touch swipe and keyboard reach the secondary cards without horizontal page overflow',async({page},info)=>{
 await page.setViewportSize({width:360,height:900});await page.goto('/');const row=page.locator('.featured-secondary');await row.scrollIntoViewIfNeeded();await row.evaluate(el=>el.scrollLeft=0);
 const box=(await row.boundingBox())!,scrollY=await page.evaluate(()=>scrollY),session=await page.context().newCDPSession(page);await session.send('Emulation.setTouchEmulationEnabled',{enabled:true});
 await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width*.85,y:box.y+70}]});
 for(let i=1;i<=6;i++)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:box.x+box.width*(.85-i*.1),y:box.y+70}]});
 await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await expect.poll(()=>row.evaluate(el=>el.scrollLeft)).toBeGreaterThan(30);expect(Math.abs(await page.evaluate(()=>scrollY)-scrollY)).toBeLessThan(5);await session.detach();
 await row.evaluate(el=>el.scrollLeft=0);await row.focus();await page.keyboard.press('ArrowRight');await expect.poll(()=>row.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
 const favourite=row.locator('.favorite-button').nth(1);await favourite.focus();const before=await favourite.getAttribute('aria-pressed');await page.keyboard.press('Enter');await expect(favourite).toHaveAttribute('aria-pressed',before==='true'?'false':'true');
 const all=row.locator('.featured-all');await all.focus();await expect(all).toBeFocused();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360);await row.screenshot({path:info.outputPath('featured-swiped-360.png')});await page.keyboard.press('Enter');await expect(page.locator('.experiment-card')).toHaveCount(18);
});
