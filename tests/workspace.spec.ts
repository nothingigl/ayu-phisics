import {openCircuitAdvanced} from "./helpers/board";
import {titles} from '../src/experiments/catalog';
import {test,expect} from '@playwright/test';
import {catalogueIds} from '../src/experiments/routes';
import {extensionDictionaries} from '../src/i18n/extension';
import {compactDictionaries} from '../src/i18n/compact';
import {contrastFailures} from './helpers/contrast';
import {boardPoint} from './helpers/board';
const m=extensionDictionaries.kk.common,c=compactDictionaries.kk;
test.beforeEach(async({page})=>{const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});(page as any).workspaceErrors=errors;});
test.afterEach(async({page})=>expect((page as any).workspaceErrors).toEqual([]));
test('all eighteen scenes align with site content with controls underneath and a working fold',async({page},info)=>{
 test.setTimeout(120000);
 for(const width of [360,1440,1920]){await page.setViewportSize({width,height:900});for(const id of catalogueIds){
  await page.goto('/#/experiment/'+id);await expect(page.locator('h1')).toHaveText(titles.kk[id-1]);const canvas=page.locator('canvas'),scene=page.locator('.experiment-workspace .scene-panel'),panel=page.locator('.workspace-controls');await expect(canvas).toBeVisible();
  const s=(await scene.boundingBox())!,p=(await panel.boundingBox())!,b=(await canvas.boundingBox())!;const bounds=await page.locator('main.lab-page').evaluate(el=>{const r=el.getBoundingClientRect(),css=getComputedStyle(el);return{left:r.left+parseFloat(css.paddingLeft),right:r.right-parseFloat(css.paddingRight),width:r.width}});expect(Math.abs(s.x-bounds.left)).toBeLessThanOrEqual(1);expect(Math.abs(s.x+s.width-bounds.right)).toBeLessThanOrEqual(1);expect(bounds.width).toBeLessThanOrEqual(1320);expect(p.y).toBeGreaterThanOrEqual(s.y+s.height-1);expect(b.height).toBeGreaterThanOrEqual(300);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
  const summary=panel.locator(':scope > summary');await summary.focus();await page.keyboard.press('Enter');await expect(summary).toHaveAttribute('aria-expanded','false');await expect(canvas).toBeVisible();await page.keyboard.press('Enter');await expect(summary).toHaveAttribute('aria-expanded','true');
  if([15,20,22].includes(id)&&width!==1920)await page.screenshot({path:info.outputPath(width+'-'+id+'.png'),fullPage:true});
 }}
});
test('expansion, Escape, folding and resize preserve paused and running simulations',async({page},info)=>{
 for(const id of [7,15,18,20,21,22]){
  await page.goto('/#/experiment/'+id);await expect(page.locator('h1')).toHaveText(titles.kk[id-1]);const canvas=page.locator('canvas'),node=await canvas.elementHandle();
  const start=page.locator(id===7?'.transport .primary':id===15?'.circuit-transport .primary':id===22?'.pulley-start':'.magnetic-transport .primary');
  if(id!==18){await start.click();await expect(page.locator('.timer')).not.toContainText('0.00');await start.click();}
  const time=id===18?'':await page.locator('.timer').innerText(),values=await page.locator('.reading strong').allTextContents();
  await page.getByRole('button',{name:c.expandScene,exact:true}).click();await expect(page.locator('.experiment-workspace')).toHaveClass(/is-expanded/);expect(await node!.evaluate(el=>el.isConnected)).toBe(true);if(await page.evaluate(()=>document.fullscreenEnabled))await expect.poll(()=>page.evaluate(()=>Boolean(document.fullscreenElement))).toBe(true);
  const frame=(await page.locator('.scene-panel').boundingBox())!,picture=(await canvas.boundingBox())!;expect(frame.height).toBeGreaterThanOrEqual(picture.height);
  if([15,21].includes(id))await page.screenshot({path:info.outputPath('fullscreen-'+id+'.png')});
  if(id===15){await page.keyboard.press('Shift+Tab');expect(await page.evaluate(()=>Boolean(document.activeElement?.closest('.experiment-workspace')))).toBe(true);await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:c.restoreScene,exact:true})).toBeFocused();}
  await page.locator('.workspace-controls > summary').click();await page.locator('.workspace-controls > summary').click();
  await page.keyboard.press('Escape');await expect(page.locator('.experiment-workspace')).not.toHaveClass(/is-expanded/);expect(await page.locator('.reading strong').allTextContents()).toEqual(values);if(id!==18)await expect(page.locator('.timer')).toHaveText(time);
 }
 await page.goto('/#/experiment/21');await page.locator('.magnetic-transport .primary').click();await expect(page.locator('.timer')).not.toContainText('0.00');const before=Number((await page.locator('.timer').innerText()).match(/[\d.]+/)![0]);
 await page.getByRole('button',{name:c.expandScene,exact:true}).click();await page.waitForTimeout(180);expect(Number((await page.locator('.timer').innerText()).match(/[\d.]+/)![0])).toBeGreaterThan(before);await page.keyboard.press('Escape');await expect(page.locator('.magnetic-transport .primary')).toContainText('Кідірту');
});
test('responsive board fits without horizontal scroll and retains drag and terminal coordinates after zoom',async({page},info)=>{
 for(const width of [360,1440]){
  await page.setViewportSize({width,height:900});await page.goto('/#/experiment/15');await openCircuitAdvanced(page);await page.getByRole('combobox',{name:m.preset,exact:true}).selectOption('0');const board=page.locator('.circuit-board'),viewport=page.locator('.board-viewport');await expect(board).toBeVisible();
  await expect.poll(()=>viewport.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  await page.getByRole('combobox',{name:m.selected,exact:true}).selectOption('R1');await page.getByRole('spinbutton',{name:m.xPosition,exact:true}).fill('340');
  for(const zoom of [false,true]){
   if(zoom)await page.getByRole('button',{name:c.zoomIn,exact:true}).click();
   const body=board.getByRole('button',{name:'R1 '+m.resistor,exact:true});await body.scrollIntoViewIfNeeded();const b=(await body.boundingBox())!,scale=Number(await board.getAttribute('data-scale'));
   const previous=Number(await page.getByRole('spinbutton',{name:m.xPosition,exact:true}).inputValue());await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2+20*scale,b.y+b.height/2,{steps:4});await page.mouse.up();expect(Number(await page.getByRole('spinbutton',{name:m.xPosition,exact:true}).inputValue())).toBeCloseTo(previous+20,2);
  }
  const ends=board.locator('.terminal-target');for(const box of await ends.evaluateAll(els=>els.map(el=>({w:el.getBoundingClientRect().width,h:el.getBoundingClientRect().height})))){expect(box.w).toBeGreaterThanOrEqual(44);expect(box.h).toBeGreaterThanOrEqual(44);}
  await page.getByRole('button',{name:c.fitScene,exact:true}).click();await expect.poll(()=>viewport.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  await page.getByRole('combobox',{name:m.preset,exact:true}).selectOption('5');await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(page.locator('.lamp-status')).toHaveAttribute('data-lamp-state','on');await page.getByRole('button',{name:'Кідірту',exact:true}).click();
  await viewport.screenshot({path:info.outputPath('board-fit-'+width+'.png')});
 }
});
test('fullscreen fallback supports keyboard, themes and translated names on mobile',async({page},info)=>{
 await page.addInitScript(()=>{Element.prototype.requestFullscreen=()=>Promise.reject(new Error('unavailable'));});await page.setViewportSize({width:360,height:900});
 for(const lang of ['kk','ru','en'] as const)for(const theme of ['light','dark']){
  await page.goto('/#/experiment/18');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
  if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();
  const c=compactDictionaries[lang];await page.getByRole('button',{name:c.expandScene,exact:true}).click();await expect(page.getByRole('button',{name:c.restoreScene,exact:true})).toBeFocused();
  expect(await contrastFailures(page)).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360);
  if(lang==='kk')await page.screenshot({path:info.outputPath('fallback-'+theme+'-360.png')});
  await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:c.expandScene,exact:true})).toBeFocused();
 }

});


test('circuit fit avoids native scrollbar feedback at fractional sizes and after zoom',async({page},info)=>{
 await page.setViewportSize({width:1393,height:893});await page.goto('/#/experiment/15');await openCircuitAdvanced(page);
 const viewport=page.locator('.board-viewport'),board=page.locator('.circuit-board');
 for(const theme of ['dark','light']){
  if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();
  for(const [width,height] of [[1115.5,535.5],[1115.98,536.4],[328.25,431.8]]){
   await viewport.evaluate((el,size)=>{(el as HTMLElement).style.width=size[0]+'px';(el as HTMLElement).style.height=size[1]+'px';},[width,height]);
   await page.getByRole('button',{name:c.fitScene,exact:true}).click();
   await expect.poll(()=>viewport.evaluate(el=>{const v=el.getBoundingClientRect(),b=el.querySelector('.circuit-board')!.getBoundingClientRect();return b.width<=v.width+.01&&b.height<=v.height+.01&&el.scrollHeight<=el.clientHeight&&el.scrollWidth<=el.clientWidth;})).toBe(true);
   await expect(viewport).toHaveCSS('overflow','hidden');
   const before=await page.getByRole('spinbutton',{name:m.xPosition,exact:true}).inputValue();
   await page.getByRole('button',{name:c.zoomIn,exact:true}).click();await expect(viewport).toHaveCSS('overflow','auto');
   await page.getByRole('button',{name:c.fitScene,exact:true}).click();await expect(viewport).toHaveClass(/is-fit/);
   await expect(page.getByRole('spinbutton',{name:m.xPosition,exact:true})).toHaveValue(before);
  }
  await viewport.evaluate(el=>{(el as HTMLElement).style.width='';(el as HTMLElement).style.height='';});
  await expect.poll(()=>board.evaluate(el=>el.getBoundingClientRect().width<=el.parentElement!.getBoundingClientRect().width)).toBe(true);
  await viewport.screenshot({path:info.outputPath('fit-no-scrollbars-'+theme+'.png')});
 }
});
