import {useCompact} from '../i18n/compact';
const symbols={drag:'M8 3v11m0-7 4-3m-4 3-4-3M3 14l5 6 5-6m4-10v15m-3-3 3 3 3-3',adjust:'M3 6h18M3 12h18M3 18h18M8 3v6m8 0v6m-6 0v6',play:'m8 4 12 8-12 8V4Z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'};
function Glyph({name}:{name:keyof typeof symbols}){return <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={symbols[name]}/></svg>;}
export function ActionGuide({id=0}:{id?:number}){
 const c=useCompact(),staticScene=[17,18,19].includes(id);
 return <ol className="action-guide scene-instruction" aria-label={c.help}>{([['drag',c.move],['adjust',c.adjust],[staticScene?'eye':'play',staticScene?c.observe:c.run]] as const).map(([icon,label],i)=><li key={icon}><Glyph name={icon}/><span>{label}</span>{i<2&&<b aria-hidden="true">→</b>}</li>)}</ol>;
}
export function ModelChip({id}:{id:number}){const c=useCompact();return <span className="model-chip model-note">{[3,4].includes(id)?c.noAir:[13,14].includes(id)?c.qualitative:[11,12].includes(id)?c.fluid:id===6?c.friction:[17,18].includes(id)?c.paraxial:id===19?c.field:id===22?c.massless:c.ideal}</span>;}
export function ConceptDiagram({id}:{id:number}){
 const c=useCompact();const tokens:Record<number,string[]>={1:['v × Δt','→','Δx'],2:['a × Δt','→','Δv'],3:['h₀, g','→','t'],4:['v₀, θ, g','→','x, y'],5:['F ÷ m','→','a'],6:['α, μ','F','a'],7:['p₁ + p₂','=','const'],8:['mgh','⇄','½mv²'],9:['L ↑','→','T ↑'],10:['−kx','→','F'],11:['A ↓','→','v ↑'],12:['h ↓','→','v ↓'],13:[c.shape,'→',c.flow],14:['α','→',c.flow],15:['U','I','P'],17:['d₀, f','→','dᵢ, m'],18:['d₀, f','→','dᵢ, m'],19:['N','→','S'],20:['ΔΦ/Δt','ε','I'],21:['ω','ε','P'],22:['m₁, m₂','a','T']};
 return <div className="concept-diagram" role="img" aria-label={(tokens[id]||[]).join(' ')}>{(tokens[id]||[]).map((token,i)=><span key={i}>{i>0&&!['→','⇄','='].includes(token)&&!['→','⇄','='].includes((tokens[id]||[])[i-1])&&<i aria-hidden="true">→</i>}<strong>{token}</strong></span>)}</div>;
}
const processSymbols:Record<string,string>={
 sensor:'M4 9h7v6H4V9Zm10-2c4 3 4 7 0 10m3-13c7 5 7 11 0 16',
 motion:'M3 16h15V9H6v7m1 0v3m8-3v3M14 4h7m-3-3 3 3-3 3',
 grip:'M9 3v7l-5 4v7m11-18v7l5 4v7M4 18h5v-5m11 5h-5v-5M9 3h6',
 load:'M4 8h16v13H4V8Zm4 0V4h8v4',
 balance:'M12 3v17M4 7h16M6 7 2 15h8L6 7Zm12 0-4 8h8l-4-8M7 21h10',
 wheel:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v10m-5-5h10m-8-3 6 6m0-6-6 6',
 support:'M3 21h18M6 21 12 5l6 16M7 15h10',
 stop:'M5 5h14v14H5V5Z',
 blade:'M12 11C1 1 21-2 13 11m0 1c15-3 8 16 0 2m-2 0C8 29-8 11 10 12M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
 force:'M12 22V3m-6 7 6-7 6 7',
 control:'M3 5h18v14H3V5Zm4 4h3m4 0h3m-10 5h10',
 target:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0-3v6m0 10v6M1 12h6m10 0h6',
 sort:'M12 2v8M5 15v-3h14v3M2 17h6v5H2v-5Zm14 0h6v5h-6v-5Z',
 choose:'M4 4h16v16H4V4Zm3 4h4m-4 4h6m-6 4h3m5-2 6 8 1-6-7-2Z',
 experiment:'M9 2h6m-5 0v8L3 22h18l-7-12V2M7 16h10',
 measure:'M3 5h18v14H3V5Zm3 0v7m4-7v4m4-4v7m4-7v4',
 plan:'M4 3h16v18H4V3Zm3 4h2m3 0h5m-10 5h2m3 0h5m-10 5h2m3 0h5',
 clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 3',
 result:'M3 3v18h18M7 17v-5m5 5V7m5 10V4',
 angle:'M3 3v18h18M3 21 19 5M3 13a8 8 0 0 1 6 3',
 light:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
 power:'m13 2-9 12h7l-1 8 10-13h-7l1-7Z',
 water:'M12 2C8 8 4 12 4 16a8 8 0 0 0 16 0c0-4-4-8-8-14Z',
 material:'m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
 heat:'M5 22c-5-5 5-9 0-14m7 14c-5-5 5-9 0-14m7 14c-5-5 5-9 0-14M9 5l3-3 3 3',
 flow:'M2 6c10 0 10 5 20 5M2 12c10 0 10 4 20 4M2 18h20',
 shape:'M4 5h7v14H4V5Zm14 0c-7 6-7 8 0 14 5-5 5-9 0-14Z',
};
const projectSymbols:Record<string,string[]>={
 'sensor-gripper-robot':['sensor','motion','grip'],'front-platform-rover':['load','balance','motion'],'insect-shaped-rover':['wheel','support','motion'],'mobile-container-robot':['load','motion','stop'],'four-rotor-airframe':['blade','force','balance'],
 'obstacle-robot':['sensor','control','motion'],'sorting-arm':['target','grip','sort'],'physics-lab':['choose','experiment','measure'],'study-planner':['plan','clock','result'],'solar-angle':['angle','light','power'],'smart-irrigation':['water','sensor','water'],'insulation':['material','heat','measure'],'mini-wind-tunnel':['shape','flow','flow']
};
function ProcessIcon({name}:{name:string}){return <svg className="line-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={processSymbols[name]||processSymbols.result}/></svg>;}
export function ProjectFlow({id}:{id:string}){
 const c=useCompact(),index=['sensor-gripper-robot','front-platform-rover','insect-shaped-rover','mobile-container-robot','four-rotor-airframe','obstacle-robot','sorting-arm','physics-lab','study-planner','solar-angle','smart-irrigation','insulation','mini-wind-tunnel'].indexOf(id),labels=c.projectFlows[index]||[c.select,c.adjust,c.measure];
 return <section className="project-flow"><h2>{c.research}</h2><ol>{labels.map((label,i)=><li key={label+i}><ProcessIcon name={projectSymbols[id]?.[i]||'result'}/><span>{label}</span>{i<2&&<b aria-hidden="true">→</b>}</li>)}</ol></section>;
}
