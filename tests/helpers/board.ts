import type {Locator} from '@playwright/test';
export async function boardPoint(board:Locator,x:number,y:number){
 const view=await board.evaluate(el=>({scale:Number((el as HTMLElement).dataset.scale),x:Number((el as HTMLElement).dataset.offsetX),y:Number((el as HTMLElement).dataset.offsetY)}));
 return {x:view.x+x*view.scale,y:view.y+y*view.scale,scale:view.scale};
}

export async function openCircuitAdvanced(page:import('@playwright/test').Page){
 const details=page.locator('.circuit-advanced');
 if(await details.getAttribute('open')===null)await details.locator(':scope > summary').click();
}
