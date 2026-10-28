/** Orthographic oblique view of a frame rotating around its vertical y-axis.
 * u=(sinθ,0,-cosθ), v=(0,1,0), so normal=(cosθ,0,sinθ) and flux=BA cosθ.
 */
export function rotorPoint(angle:number,u:number,y:number):[number,number]{
 const x=u*Math.sin(angle),z=-u*Math.cos(angle);
 return [.90*x+.42*z,y+.10*x-.22*z];
}
export function rotorNormal(angle:number,length=.18):[number,number]{
 const x=length*Math.cos(angle),z=length*Math.sin(angle);
 return [.90*x+.42*z,.10*x-.22*z];
}
