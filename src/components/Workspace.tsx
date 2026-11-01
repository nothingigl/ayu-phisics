import {useEffect,useRef,useState,type ReactNode} from 'react';
import {useCompact} from '../i18n/compact';
/** Layout only: children remain mounted when panels close or the scene expands. */
export function ControlsPanel({children,className=''}:{children:ReactNode;className?:string}){
 const c=useCompact(),[open,setOpen]=useState(true);
 return <details className="workspace-controls" open={open} onToggle={event=>setOpen(event.currentTarget.open)}>
  <summary aria-expanded={open}><span aria-hidden="true">⚙</span> {c.controls}</summary>
  <div className={'controls-panel '+className}>{children}</div>
 </details>;
}
export function InstrumentPanel({children,className=''}:{children:ReactNode;className?:string}){
 const c=useCompact();
 return <aside className={'readings instrument-panel '+className} aria-label={c.indicators} tabIndex={0}><h2>{c.indicators}</h2>{children}</aside>;
}
export function Workspace({children,className=''}:{children:ReactNode;className?:string}){
 const c=useCompact(),root=useRef<HTMLElement>(null),button=useRef<HTMLButtonElement>(null),returnFocus=useRef<HTMLElement|null>(null);
 const [expanded,setExpanded]=useState(false);
 const exit=()=>{if(document.fullscreenElement===root.current)void document.exitFullscreen().catch(()=>setExpanded(false));else setExpanded(false);};
 useEffect(()=>{const changed=()=>setExpanded(document.fullscreenElement===root.current);document.addEventListener('fullscreenchange',changed);return()=>{document.removeEventListener('fullscreenchange',changed);if(document.fullscreenElement===root.current)void document.exitFullscreen().catch(()=>{});};},[]);
 useEffect(()=>{
  if(!expanded){if(returnFocus.current?.isConnected)returnFocus.current.focus({preventScroll:true});return;}
  const overflow=document.body.style.overflow;document.body.style.overflow='hidden';button.current?.focus({preventScroll:true});
  const keys=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){event.preventDefault();exit();}
   if(event.key==='Tab'){
    const nodes=Array.from(root.current!.querySelectorAll<HTMLElement>('button,a[href],input,select,textarea,summary,[tabindex]:not([tabindex="-1"])')).filter(el=>el.checkVisibility()&&!el.hasAttribute('disabled'));
    const first=nodes[0],last=nodes.at(-1);if(!first)return;
    if(event.shiftKey&&(document.activeElement===first||!root.current!.contains(document.activeElement))){event.preventDefault();last?.focus();}
    else if(!event.shiftKey&&(document.activeElement===last||!root.current!.contains(document.activeElement))){event.preventDefault();first.focus();}
   }
  };
  document.addEventListener('keydown',keys);return()=>{document.body.style.overflow=overflow;document.removeEventListener('keydown',keys);};
 },[expanded]);
 return <section ref={root} className={'experiment-workspace '+className+(expanded?' is-expanded':'')} role={expanded?'dialog':undefined} aria-modal={expanded?true:undefined} aria-label={c.expandScene}>
  <button ref={button} className="workspace-expand" aria-label={expanded?c.restoreScene:c.expandScene} title={expanded?c.restoreScene:c.expandScene} aria-pressed={expanded} onClick={()=>{
   if(expanded){exit();return;}returnFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;setExpanded(true);
   const element=root.current!;if(element.requestFullscreen)void element.requestFullscreen().catch(()=>{/* CSS expansion is the fallback. */});
  }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d={expanded?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6'}/></svg></button>
  {children}
 </section>;
}
