import {test,expect} from '@playwright/test';

test('detailed aero bodies, rotation and both themes on mobile and desktop',async({page},info)=>{
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  for(const width of [360,1440]){
    await page.setViewportSize({width,height:900});
    await page.goto('/#/experiment/13');
    await expect(page.locator('canvas')).toBeVisible();
    for(const theme of ['light','dark']){
      if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();
      for(let shape=0;shape<4;shape++){
        await page.locator('#param-shape').selectOption(String(shape));
        await page.locator('#param-angle').fill(shape===1?'22':'0');
        await page.locator('.scene-panel').screenshot({path:info.outputPath(theme+'-'+width+'-shape-'+shape+'.png')});
      }
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
    await page.goto('/#/experiment/13?mode=wing');
    await expect(page.locator('#param-angle')).toHaveValue('8');
    for(const theme of ['light','dark']){
      if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();
      for(const angle of ['8','35']){
        await page.locator('#param-angle').fill(angle);
        await page.locator('.scene-panel').screenshot({path:info.outputPath(theme+'-'+width+'-wing-'+angle+'.png')});
      }
    }
  }
  expect(errors).toEqual([]);
});

test('aero theme redraw preserves running and paused time and parameters',async({page})=>{
  await page.goto('/#/experiment/13');
  await page.locator('#param-shape').selectOption('3');
  await page.locator('#param-x').fill('11');
  await page.locator('#param-angle').fill('-15');
  await page.locator('.transport .primary').click();
  await expect(page.locator('.timer')).not.toContainText('0.00');
  await page.locator('.theme-toggle').click();
  await expect(page.locator('#param-x')).toHaveValue('11');
  await page.locator('.transport .primary').click();
  const time=await page.locator('.timer').innerText();
  await page.locator('.theme-toggle').click();
  await expect(page.locator('.timer')).toHaveText(time);
  await expect(page.locator('#param-angle')).toHaveValue('-15');
  await page.getByRole('combobox',{name:'Тіл / Язык / Language'}).selectOption('en');
  await expect(page.locator('.timer')).toHaveText(time);
});
