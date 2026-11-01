import {openCircuitAdvanced} from "./helpers/board";
import {test,expect} from '@playwright/test';
import {extensionDictionaries} from '../src/i18n/extension';
import {contrastFailures} from './helpers/contrast';
import {pulleyViewport} from '../src/experiments/mechanics/pulley-render';
const m=extensionDictionaries.kk.common;
test.beforeEach(async({page})=>{const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});(page as any).loadErrors=errors;});
test.afterEach(async({page})=>expect((page as any).loadErrors).toEqual([]));
test('bulb preset lights from actual current, rheostat dims it and open switch removes power',async({page},info)=>{
 await page.goto('/#/experiment/15');await openCircuitAdvanced(page);await page.getByRole('combobox',{name:m.preset,exact:true}).selectOption('5');
 for(const name of [m.lamp,m.heater,m.rheostat])await expect(page.getByRole('combobox',{name:m.add,exact:true}).locator('option').filter({hasText:name})).toHaveCount(1);
 const lamp=page.locator('.reading').filter({has:page.locator('span',{hasText:'L · '+m.lamp})});
 await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(lamp).toContainText('25%');await expect(lamp.locator('[data-lamp-state]')).toHaveAttribute('data-lamp-state','on');
 const bulbPixel=()=>page.locator('.circuit-board canvas').evaluate(el=>{const c=el as HTMLCanvasElement,b=c.parentElement!,k=c.width/c.getBoundingClientRect().width,scale=Number(b.dataset.scale),x=Number(b.dataset.offsetX)+550*scale,y=Number(b.dataset.offsetY)+312*scale;return Array.from(c.getContext('2d')!.getImageData(Math.round(x*k),Math.round(y*k),1,1).data).slice(0,3)});const onPixel=await bulbPixel();expect(onPixel[0]).toBeGreaterThan(240);expect(onPixel[2]).toBeLessThan(190);
 await page.getByRole('button',{name:'Кідірту',exact:true}).click();const heat=await lamp.locator('strong').last().innerText();await page.waitForTimeout(100);expect(await lamp.locator('strong').last().innerText()).toBe(heat);
 await page.getByRole('combobox',{name:m.selected,exact:true}).selectOption('R1');await page.getByRole('spinbutton',{name:m.value,exact:true}).fill('100');await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(lamp).toContainText('1%');
 await page.getByRole('button',{name:'Кідірту',exact:true}).click();await page.getByRole('combobox',{name:m.selected,exact:true}).selectOption('S');await page.getByRole('checkbox',{name:m.closed,exact:true}).uncheck();await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(lamp).toContainText('0%');await expect(lamp.locator('[data-lamp-state]')).toHaveAttribute('data-lamp-state','off');expect(await bulbPixel()).not.toEqual(onPixel);await page.locator('.board-viewport').screenshot({path:info.outputPath('lamp-off.png')});await page.getByRole('button',{name:'Кідірту',exact:true}).click();
 await page.getByRole('checkbox',{name:m.closed,exact:true}).check();await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(lamp).toContainText('1%');await page.getByRole('button',{name:'Кідірту',exact:true}).click();
 await page.locator('.board-viewport').screenshot({path:info.outputPath('lamp-rheostat.png')});
 await page.getByRole('combobox',{name:m.preset,exact:true}).selectOption('6');await page.getByRole('button',{name:'Бастау',exact:true}).click();await expect(page.locator('.reading').filter({hasText:'H · '+m.heater})).toContainText('0.6666');
});
test('all new loads can be placed and wired using taps and accessible terminal buttons at 360px',async({page})=>{
 await page.setViewportSize({width:360,height:900});await page.goto('/#/experiment/15');await openCircuitAdvanced(page);await page.getByRole('button',{name:m.clear,exact:true}).click();
 for(const [i,kind] of ['lamp','rheostat','heater'].entries()){await page.getByRole('combobox',{name:m.add,exact:true}).selectOption(kind);await page.getByRole('button',{name:m.add,exact:true}).click();await page.getByRole('spinbutton',{name:m.xPosition,exact:true}).fill(String(120+i*210));await page.getByRole('spinbutton',{name:m.yPosition,exact:true}).fill(String(120+i*120));}
 await expect(page.locator('.part-target')).toHaveCount(3);const options=await page.getByRole('combobox',{name:m.selected,exact:true}).locator('option').allTextContents();expect(options.some(v=>v.includes(m.lamp))).toBe(true);
 const terms=page.locator('.terminal-target');await terms.nth(0).click();await terms.nth(3).click();
 const r=await terms.nth(0).boundingBox();expect(r!.width).toBeGreaterThanOrEqual(44);expect(r!.height).toBeGreaterThanOrEqual(44);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360);
});
test('both pulley masses, dynamic balance, direct drag, pause and preserved state',async({page},info)=>{
 await page.goto('/#/experiment/22');await page.getByRole('button',{name:m.movingPulley,exact:true}).click();
 const left=page.getByRole('spinbutton',{name:m.leftMass,exact:true}),right=page.getByRole('spinbutton',{name:m.rightMass,exact:true}),position=page.getByRole('spinbutton',{name:m.leftPosition,exact:true});
 const reading=(name:string)=>page.locator('.reading').filter({has:page.locator('span',{hasText:name})});
 await left.fill('14');await expect(right).toHaveValue('7');await expect(reading(m.pulleyAcceleration)).toContainText('0.00');
 await right.fill('9');await expect(left).toHaveValue('14');expect(Number((await reading(m.pulleyAcceleration).locator('strong').innerText()).split(' ')[0])).toBeGreaterThan(0);
 await left.fill('10');await right.fill('7');await position.fill('0.2');await expect(reading(m.rightTravel)).toContainText('0.40');
 const canvas=page.locator('canvas');await canvas.scrollIntoViewIfNeeded();const b=(await canvas.boundingBox())!,view=pulleyViewport(b.width,b.height);
 const x=b.x+view.x+330*view.scale,y=b.y+view.y+(240+36+29)*view.scale;
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y+36*view.scale,{steps:4});await page.mouse.up();await expect(position).toHaveValue('0.4');
 await canvas.focus();await page.keyboard.press('ArrowUp');await expect(position).toHaveValue('0.45');
 await page.locator('.pulley-start').click();await expect.poll(async()=>Number(await position.inputValue())).toBeGreaterThan(.451);await page.locator('.pulley-start').click();
 const values=await page.locator('.pulley-readings strong').allTextContents(),time=await page.locator('.timer').innerText(),graph=await page.locator('.graph-panel polyline').getAttribute('points');
 await page.locator('.pulley-scene').screenshot({path:info.outputPath('two-masses-moving.png')});
 await page.locator('.theme-toggle').click();await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('en');expect(await page.locator('.pulley-readings strong').allTextContents()).toEqual(values);expect(await page.locator('.timer').innerText()).toBe(time);expect(await page.locator('.graph-panel polyline').getAttribute('points')).toBe(graph);
 await page.getByRole('button',{name:extensionDictionaries.en.common.fixedPulley,exact:true}).click();await expect(page.locator('.timer')).toContainText('0.00');await expect(page.locator('.graph-panel polyline')).toHaveCount(0);
 const en=extensionDictionaries.en.common;
 await page.getByRole('spinbutton',{name:en.leftMass,exact:true}).fill('1');await page.getByRole('spinbutton',{name:en.rightMass,exact:true}).fill('50');await page.locator('.pulley-start').click();
 await expect(page.locator('.pulley-start')).toBeDisabled();await expect(page.getByRole('spinbutton',{name:en.leftPosition,exact:true})).toHaveValue('0.8');
 const ended=await page.locator('.timer').innerText();await page.waitForTimeout(120);await expect(page.locator('.timer')).toHaveText(ended);
});
test('pulley is translated, readable in both themes and touch-draggable on mobile',async({page,context},info)=>{
 test.setTimeout(90000);
 for(const width of [360,1440]){await page.setViewportSize({width,height:900});await page.goto('/#/experiment/22');
 for(const lang of ['kk','ru','en'] as const){await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption(lang);await expect(page.locator('h1')).toHaveText(extensionDictionaries[lang].experiments[22].title);await expect(page.locator('.application-card')).toHaveCount(3);
 for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);expect(await contrastFailures(page)).toEqual([]);if(lang==='kk')await page.screenshot({path:info.outputPath('pulley-'+theme+'-'+width+'.png'),fullPage:true});}
 }
 }
 await page.setViewportSize({width:360,height:900});await page.goto('/#/experiment/22');await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('kk');const canvas=page.locator('canvas');await canvas.scrollIntoViewIfNeeded();const b=(await canvas.boundingBox())!;
 const cdp=await context.newCDPSession(page);await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true});const view=pulleyViewport(b.width,b.height);const x=b.x+view.x+310*view.scale,y=b.y+view.y+269*view.scale,scroll=await page.evaluate(()=>scrollY);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y+27*view.scale}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});expect(Number(await page.getByRole('spinbutton',{name:m.leftPosition,exact:true}).inputValue())).toBeCloseTo(.3,2);expect(await page.evaluate(()=>scrollY)).toBe(scroll);await cdp.detach();
});
