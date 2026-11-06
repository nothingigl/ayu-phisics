import {useEffect, useState} from 'react';
import {compactDictionaries} from '../i18n/compact';
import type {Lang} from '../i18n';
interface InstallPrompt extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome:'accepted'|'dismissed'}>;
}
export function InstallPWAButton({lang}:{lang:Lang}) {
  const [prompt,setPrompt]=useState<InstallPrompt|null>(null);
  const [installed,setInstalled]=useState(false);
  const [ios,setIos]=useState(false);
  const [hint,setHint]=useState(false);
  const [busy,setBusy]=useState(false);
  const c=compactDictionaries[lang];
  useEffect(()=>{
    const media=window.matchMedia('(display-mode: standalone)');
    const standalone=()=>media.matches || (navigator as Navigator & {standalone?:boolean}).standalone === true;
    setInstalled(standalone());
    setIos(/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    const available=(event:Event)=>{event.preventDefault();setPrompt(event as InstallPrompt);};
    const complete=()=>{setInstalled(true);setPrompt(null);setHint(false);};
    const change=()=>setInstalled(standalone());
    window.addEventListener('beforeinstallprompt',available);
    window.addEventListener('appinstalled',complete);
    media.addEventListener('change',change);
    return ()=>{
      window.removeEventListener('beforeinstallprompt',available);
      window.removeEventListener('appinstalled',complete);
      media.removeEventListener('change',change);
    };
  },[]);
  if(installed || (!prompt && !ios))return null;
  return <div className="pwa-install">
    <button type="button" className="pwa-install-button" aria-label={c.installApp} title={c.installApp} disabled={busy}
      aria-expanded={ios&&!prompt?hint:undefined} onClick={async()=>{
        if(!prompt){setHint(!hint);return;}
        setBusy(true);
        try{await prompt.prompt();const choice=await prompt.userChoice;if(choice.outcome==='accepted')setInstalled(true);}
        catch(error){console.warn('PhysicsMind install unavailable:',error);}
        finally{setPrompt(null);setBusy(false);}
      }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>
    </button>
    {hint&&<div className="pwa-install-hint" role="status"><p>{c.installHint}</p><button type="button" onClick={()=>setHint(false)}>{c.closeInstall}</button></div>}
  </div>;
}
