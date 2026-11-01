import {useEffect,useId,useRef,useState,type ReactNode} from "react";
import {useI18n} from "../i18n";
export function FilterPanel({children,compact=false}:{children:ReactNode;compact?:boolean}){
 const {t}=useI18n(),id=useId(),root=useRef<HTMLDivElement>(null),button=useRef<HTMLButtonElement>(null);
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  if(!compact||!open)return;
  const outside=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node))setOpen(false);};
  const keys=(event:KeyboardEvent)=>{if(event.key==='Escape'){event.preventDefault();setOpen(false);button.current?.focus();}};
  const focus=(event:FocusEvent)=>{if(!root.current?.contains(event.target as Node))setOpen(false);};
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',keys);document.addEventListener('focusin',focus);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',keys);document.removeEventListener('focusin',focus);};
 },[compact,open]);
 return <div ref={root} className={`filter-panel${compact?' is-compact':''}${open?' is-open':''}`}>
  <button ref={button} className="filter-toggle" aria-label={compact?t.filters:undefined} title={compact?t.filters:undefined} aria-expanded={open} aria-controls={id} onClick={()=>setOpen(!open)}>{compact?<span aria-hidden="true">⋯</span>:<>{t.filters}<span aria-hidden="true">{open?'−':'+'}</span></>}</button>
  <div className="filter-content" id={id} hidden={compact&&!open} onClick={event=>{if(compact&&(event.target as Element).closest("button")){setOpen(false);button.current?.focus();}}}>{children}</div>
 </div>;
}
