import {test,expect} from '@playwright/test';
import {extensionDictionaries} from '../src/i18n/extension';
import {contrastFailures} from './helpers/contrast';
const m=extensionDictionaries.kk.common;
test.beforeEach(async({page})=>{const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});(page as any).magneticErrors=errors});
test.afterEach(async({page})=>expect((page as any).magneticErrors).toEqual([]));
test('three magnetic cards, full translations, readable themes and mobile layout',async({page},info)=>{
 test.setTimeout(120000);
 for(const width of [360,1440]){
  await page.setViewportSize({width,height:900});await page.goto('/#/experiments?category=magnetism');await expect(page.locator('.experiment-card')).toHaveCount(3);
  for(const lang of ['kk','ru','en'] as const)for(const id of [19,20,21] as const){
   await page.goto('/#/experiment/'+id);await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);
   await expect(page.locator('h1')).toHaveText(extensionDictionaries[lang].experiments[id].title);
   await expect(page.locator('canvas')).toBeVisible();await expect(page.locator('.application-card')).toHaveCount(3);
   for(const theme of ['light','dark']){
    if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
    expect(await contrastFailures(page)).toEqual([]);
    if(lang==='ru'){await page.locator('.magnetic-scene').screenshot({path:info.outputPath(theme+'-'+width+'-'+id+'.png')});if(id===21)await page.screenshot({path:info.outputPath(theme+'-'+width+'-generator-page.png'),fullPage:true});}
   }
   if(width===360){const scene=await page.locator('.magnetic-scene').boundingBox(),controls=await page.locator('.magnetic-controls').boundingBox();expect(controls!.y).toBeGreaterThanOrEqual(scene!.y+scene!.height)}
  }
 }
});
test('magnet mouse drag preserves grab offset; keyboard, zero-current electromagnet and state survive themes',async({page})=>{
 await page.goto('/#/experiment/19');const canvas=page.locator('canvas');await canvas.scrollIntoViewIfNeeded();const b=(await canvas.boundingBox())!,scale=b.width/1.8;
 const x=b.x+b.width/2-.42*scale,y=b.y+b.height/2;
 await page.mouse.move(x+.03*scale,y);await page.mouse.down();await page.mouse.move(x+.33*scale,y-.07*scale,{steps:6});await page.mouse.up();
 const position=page.getByRole('spinbutton',{name:m.magnetPosition,exact:true});expect(Number(await position.inputValue())).toBeCloseTo(-.12,2);
 const height=page.getByRole('spinbutton',{name:m.blockHeight,exact:true});expect(Number(await height.inputValue())).toBeCloseTo(.07,2);
 await canvas.focus();await page.keyboard.press('ArrowRight');expect(Number(await position.inputValue())).toBeCloseTo(-.1,2);
 await page.getByRole('button',{name:m.electromagnet,exact:true}).click();await page.getByRole('spinbutton',{name:m.coilCurrent,exact:true}).fill('0');await expect(page.locator('.magnetic-readings strong').last()).toContainText('0.0000');
 await page.locator('.theme-toggle').click();await expect(position).toHaveValue('-0.1');
});
test('manual induction generates real history without auto; pause and reset preserve energy correctly',async({page})=>{
 await page.goto('/#/experiment/20');const scene=page.locator('.magnetic-readings');
 await page.getByRole('spinbutton',{name:m.magnetPosition,exact:true}).fill('0.2');
 await expect.poll(async()=>Number(await page.getByRole('spinbutton',{name:m.magnetPosition,exact:true}).inputValue())).toBeCloseTo(.2,3);
 await expect(page.locator('.magnetic-transport .primary')).toHaveText('Бастау');
 expect(Number((await scene.locator('strong').nth(4).innerText()).split(' ')[0])).toBeGreaterThan(0);
 await expect(scene.locator('strong').nth(1)).toContainText('0.0000');await expect(page.locator('.graph-panel polyline')).toBeVisible();
 await page.locator('.magnetic-transport .primary').click();await page.waitForTimeout(180);await page.locator('.magnetic-transport .primary').click();
 const time=await page.locator('.timer').innerText(),values=await scene.locator('strong').allTextContents(),graph=await page.locator('.graph-panel polyline').getAttribute('points');
 await page.locator('.theme-toggle').click();await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('ru');
 expect(await scene.locator('strong').allTextContents()).toEqual(values);await expect(page.locator('.timer')).toHaveText(time);await expect(page.locator('.graph-panel polyline')).toHaveAttribute('points',graph!);
 await page.locator('.magnetic-transport .button').click();await expect(page.locator('.timer')).toContainText('0.00');await expect(scene.locator('strong').nth(4)).toContainText('0.0000');await expect(page.locator('.graph-panel polyline')).toHaveCount(0);
});
test('generator rotates, plots sine EMF, and hidden tab stops energy until explicit resume',async({page},info)=>{
 await page.goto('/#/experiment/21');await page.locator('.magnetic-transport .primary').click();await expect(page.locator('[data-current-marker]')).toBeVisible();
 await expect.poll(async()=>Number(await page.getByRole('spinbutton',{name:m.frameAngle,exact:true}).inputValue())).toBeGreaterThan(1);
 await page.waitForTimeout(650);await page.screenshot({path:info.outputPath('generator-running.png'),fullPage:true});
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))});
 await expect(page.locator('.magnetic-transport .primary')).toHaveText('Бастау');const time=await page.locator('.timer').innerText();
 await page.waitForTimeout(150);await expect(page.locator('.timer')).toHaveText(time);await expect(page.locator('.magnetic-readings strong').nth(1)).toContainText('0.0000');
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'))});await expect(page.locator('.timer')).toHaveText(time);
});
test('touch drag on a 360px screen moves the magnetic block without scrolling the page',async({page,context})=>{
 await page.setViewportSize({width:360,height:900});await page.goto('/#/experiment/19');const canvas=page.locator('canvas');await canvas.scrollIntoViewIfNeeded();const b=(await canvas.boundingBox())!,scale=b.width/1.8;
 const session=await context.newCDPSession(page);await session.send('Emulation.setTouchEmulationEnabled',{enabled:true});
 const x=b.x+b.width/2-.42*scale,y=b.y+b.height/2;const scroll=await page.evaluate(()=>scrollY);
 await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+.2*scale,y:y-.05*scale}]});await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 expect(Number(await page.getByRole('spinbutton',{name:m.magnetPosition,exact:true}).inputValue())).toBeCloseTo(-.22,2);expect(await page.evaluate(()=>scrollY)).toBe(scroll);await session.detach();
});


test('apparatus canvas survives a temporarily collapsed layout without changing paused state',async({page})=>{
 for(const id of [20,21]){
  await page.goto('/#/experiment/'+id);const canvas=page.locator('canvas');await expect(canvas).toBeVisible();
  const before=await page.locator('.magnetic-readings strong').allTextContents();
  await canvas.evaluate(el=>{el.style.width='0px';el.style.height='0px';});
  await page.waitForTimeout(80);
  await page.locator('.theme-toggle').click();
  await canvas.evaluate(el=>{el.style.removeProperty('width');el.style.removeProperty('height');});
  await expect(canvas).toBeVisible();expect(await page.locator('.magnetic-readings strong').allTextContents()).toEqual(before);
 }
});


test('coil bulb lights only while flux changes, then visibly goes dark',async({page},info)=>{
 await page.goto('/#/experiment/20');const canvas=page.locator('canvas'),status=page.locator('.induction-lamp-status');
 await expect(status).toHaveAttribute('data-lamp-state','off');
 await page.getByRole('spinbutton',{name:m.magnetPosition,exact:true}).fill('0.4');
 await expect(status).toHaveAttribute('data-lamp-state','on');await expect.poll(async()=>Number(await canvas.getAttribute('data-lamp-power'))).toBeGreaterThan(.00001);
 await page.locator('.magnetic-scene').screenshot({path:info.outputPath('coil-lamp-on.png')});
 await expect.poll(async()=>Number(await page.getByRole('spinbutton',{name:m.magnetPosition,exact:true}).inputValue())).toBeCloseTo(.4,3);
 await expect(status).toHaveAttribute('data-lamp-state','off');await expect(canvas).toHaveAttribute('data-lamp-state','off');
 await page.locator('.magnetic-scene').screenshot({path:info.outputPath('coil-lamp-off.png')});
 await page.locator('.theme-toggle').click();await expect(status).toHaveAttribute('data-lamp-state','off');
});

test('generator winding rotates through four orientations without replacing the scene or physics',async({page},info)=>{
 await page.goto('/#/experiment/21');const angle=page.getByRole('spinbutton',{name:m.frameAngle,exact:true}),canvas=page.locator('canvas');
 const node=await canvas.elementHandle();
 for(const target of [0,90,180,270]){
  if(target)await angle.fill(String(target));await expect.poll(async()=>Number(await angle.inputValue())).toBe(target);
  await expect(page.locator('.induction-lamp-status')).toHaveAttribute('data-lamp-state','off');
  await canvas.screenshot({path:info.outputPath('generator-angle-'+target+'.png')});
  expect(await node!.evaluate(el=>el.isConnected)).toBe(true);
 }
 await page.locator('.magnetic-transport .primary').click();await expect(page.locator('.induction-lamp-status')).toHaveAttribute('data-lamp-state','on');await expect(page.locator('[data-current-marker]')).toBeVisible();
 await page.locator('.magnetic-transport .primary').click();await expect(page.locator('.induction-lamp-status')).toHaveAttribute('data-lamp-state','off');
});
