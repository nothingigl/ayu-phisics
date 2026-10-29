export interface BoardView {width:number;height:number;scale:number;offsetX:number;offsetY:number;}
export function boardView(width:number,height:number,zoom:number|null=null):BoardView{
 const w=Number.isFinite(width)?Math.max(1,width):720,h=Number.isFinite(height)?Math.max(1,height):520;
 const scale=zoom===null||!Number.isFinite(zoom)?Math.min(w/720,h/520):Math.max(.4,Math.min(2,zoom));
 const actualWidth=Math.max(w,720*scale),actualHeight=Math.max(h,520*scale);
 return {width:actualWidth,height:actualHeight,scale,offsetX:(actualWidth-720*scale)/2,offsetY:(actualHeight-520*scale)/2};
}
export function boardWorld(view:BoardView,x:number,y:number):[number,number]{return [(x-view.offsetX)/view.scale,(y-view.offsetY)/view.scale];}
