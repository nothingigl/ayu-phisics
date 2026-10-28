import {test,expect} from '@playwright/test';
import {extensionDictionaries} from '../src/i18n/extension';
import {contrastFailures} from './helpers/contrast';
import {pulleyViewport} from '../src/experiments/mechanics/pulley-render';
const m=extensionDictionaries.kk.common;
test.beforeEach(async({page})=>{const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});(page as any).loadErrors=errors;});
test.afterEach(async({page})=>expect((page as any).loadErrors).toEqual([]));
test('bulb preset lights from actual current, rheostat dims it and open switch removes power',async({page},info)=>{
 await page.goto('/#/experiment/15');await page.getByRole('combobox',{name:m.preset,exact:true}).selectOption('5');
 for(const name of [m.lamp,m.heater,m.rheostat])await expect(page.getByRole('button',{name:'+ '+name,exact:true})).toBeVisible();
 const lamp=page.locator('.reading').filter({has:page.locator('span',{hasText:'L · '+m.lamp})});
 await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(lamp).toContainText('25%');
 await page.getByRole('button',{name:'Кідірту',exact:true}).click();const heat=await lamp.locator('strong').last().innerText();await page.waitForTimeout(100);expect(await lamp.locator('strong').last().innerText()).toBe(heat);
 await page.getByRole('combobox',{name:m.selected,exact:true}).selectOption('R1');await page.getByRole('spinbutton',{name:m.value,exact:true}).fill('100');await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(lamp).toContainText('1%');
 await page.getByRole('button',{name:'Кідірту',exact:true}).click();await page.getByRole('combobox',{name:m.selected,exact:true}).selectOption('S');await page.getByRole('checkbox',{name:m.closed,exact:true}).uncheck();await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(lamp).toContainText('0%');await page.getByRole('button',{name:'Кідірту',exact:true}).click();
 await page.getByRole('checkbox',{name:m.closed,exact:true}).check();await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(lamp).toContainText('1%');await page.getByRole('button',{name:'Кідірту',exact:true}).click();
 await page.locator('.board-viewport').screenshot({path:info.outputPath('lamp-rheostat.png')});
 await page.getByRole('combobox',{name:m.preset,exact:true}).selectOption('6');await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(page.locator('.reading').filter({hasText:'H · '+m.heater})).toContainText('0.6666');
});
test('all new loads can be placed and wired using taps and accessible terminal buttons at 360px',async({page})=>{
 await page.setViewportSize({width:360,height:900});await page.goto('/#/experiment/15');await page.getByRole('button',{name:m.clear,exact:true}).click();
 for(const [i,name] of [m.lamp,m.rheostat,m.heater].entries()){await page.getByRole('button',{name:'+ '+name,exact:true}).click();await page.getByRole('button',{name:m.add,exact:true}).click();await page.getByRole('spinbutton',{name:m.xPosition,exact:true}).fill(String(120+i*210));await page.getByRole('spinbutton',{name:m.yPosition,exact:true}).fill(String(120+i*120));}
 await expect(page.locator('.part-target')).toHaveCount(3);const options=await page.getByRole('combobox',{name:m.selected,exact:true}).locator('option').allTextContents();expect(options.some(v=>v.includes(m.lamp))).toBe(true);
 const terms=page.locator('.terminal-target');await terms.nth(0).click();await terms.nth(3).click();
 const r=await terms.nth(0).boundingBox();expect(r!.width).toBeGreaterThanOrEqual(44);expect(r!.height).toBeGreaterThanOrEqual(44);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360);
});
test('pulley model, manual drag, keyboard, mode reset and state retention',async({page})=>{
 await page.goto('/#/experiment/22');await page.getByRole('button',{name:m.movingPulley,exact:true}).click();await page.getByRole('spinbutton',{name:m.ropePull,exact:true}).fill('1');
 const reading=(name:string)=>page.locator('.reading').filter({has:page.locator('span',{hasText:name})});await expect(reading(m.liftHeight)).toContainText('0.50');await expect(reading(m.pullForce)).toContainText('49.05');
 const canvas=page.locator('canvas');await canvas.scrollIntoViewIfNeeded();const b=(await canvas.boundingBox())!;
 const view=pulleyViewport(b.width,b.height);const x=b.x+view.x+360*view.scale,y=b.y+view.y+235*view.scale;await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y+27.5*view.scale,{steps:4});await page.mouse.up();await expect(page.getByRole('spinbutton',{name:m.ropePull,exact:true})).toHaveValue('1.5');
 await canvas.focus();await page.keyboard.press('ArrowDown');await expect(page.getByRole('spinbutton',{name:m.ropePull,exact:true})).toHaveValue('1.55');
 await page.locator('.pulley-start').click();await expect.poll(async()=>Number(await page.getByRole('spinbutton',{name:m.ropePull,exact:true}).inputValue())).toBeGreaterThan(1.56);await page.locator('.pulley-start').click();
 const values=await page.locator('.pulley-readings strong').allTextContents(),time=await page.locator('.timer').innerText(),graph=await page.locator('.graph-panel polyline').getAttribute('points');
 await page.locator('.theme-toggle').click();await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('en');expect(await page.locator('.pulley-readings strong').allTextContents()).toEqual(values);expect(await page.locator('.timer').innerText()).toBe(time);expect(await page.locator('.graph-panel polyline').getAttribute('points')).toBe(graph);
 await page.getByRole('button',{name:extensionDictionaries.en.common.fixedPulley,exact:true}).click();await expect(page.locator('.timer')).toContainText('0.00');await expect(page.locator('.graph-panel polyline')).toHaveCount(0);
});
test('pulley is translated, readable in both themes and touch-draggable on mobile',async({page,context},info)=>{
 test.setTimeout(90000);
 for(const width of [360,1440]){await page.setViewportSize({width,height:900});await page.goto('/#/experiment/22');
 for(const lang of ['kk','ru','en'] as const){await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);await expect(page.locator('h1')).toHaveText(extensionDictionaries[lang].experiments[22].title);await expect(page.locator('.application-card')).toHaveCount(3);
 for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);if(lang==='kk')await page.screenshot({path:info.outputPath('pulley-'+theme+'-'+width+'.png'),fullPage:true});}
 }
 }
 await page.setViewportSize({width:360,height:900});await page.goto('/#/experiment/22');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('kk');const canvas=page.locator('canvas');await canvas.scrollIntoViewIfNeeded();const b=(await canvas.boundingBox())!;
 const cdp=await context.newCDPSession(page);await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true});const view=pulleyViewport(b.width,b.height);const x=b.x+view.x+300*view.scale,y=b.y+view.y+180*view.scale,scroll=await page.evaluate(()=>scrollY);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y+55*view.scale}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});expect(Number(await page.getByRole('spinbutton',{name:m.ropePull,exact:true}).inputValue())).toBeCloseTo(1,2);expect(await page.evaluate(()=>scrollY)).toBe(scroll);await cdp.detach();
});
