import {test} from 'node:test';
import assert from 'node:assert/strict';
import {boardView,boardWorld} from '../experiments/electricity/geometry';
test('fit and zoom preserve circuit world coordinates at all viewport sizes',()=>{
 for(const [width,height] of [[336,432],[720,520],[1392,540],[1872,680]])for(const zoom of [null,.5,1,2]){
  const view=boardView(width,height,zoom);
  for(const [x,y] of [[70,70],[120,260],[650,450]]){
   const point=boardWorld(view,view.offsetX+x*view.scale,view.offsetY+y*view.scale);
   assert.ok(Math.abs(point[0]-x)<1e-9&&Math.abs(point[1]-y)<1e-9);
  }
  if(zoom===null){assert.ok(view.width<=width+1e-9);assert.ok(view.height<=height+1e-9);}
 }
});
test('zero-sized and nonfinite viewport inputs stay finite and zoom is bounded',()=>{
 for(const [w,h,z] of [[0,0,null],[NaN,Infinity,null],[500,300,NaN],[500,300,999]] as const){const v=boardView(w,h,z);assert.ok(Object.values(v).every(Number.isFinite));assert.ok(v.scale>0&&v.scale<=2);}
});


test('fit never exceeds fractional CSS viewport dimensions or acquires floating-point overflow',()=>{
 for(const [width,height] of [[1115.5,535.5],[1115.98,536.4],[328.25,431.8],[1219.5,537.6]]){
  const v=boardView(width,height);
  assert.ok(v.width<=width&&v.height<=height);
  assert.ok(720*v.scale<=v.width+1e-9&&520*v.scale<=v.height+1e-9);
  assert.equal(v.width,Math.floor(width));assert.equal(v.height,Math.floor(height));
 }
});
