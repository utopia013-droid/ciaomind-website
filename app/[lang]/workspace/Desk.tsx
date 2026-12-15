'use client';
import {useEffect,useState} from 'react';
import {estimate} from './estimate';
import './desk.css';

type Pair={sourceLanguage:string,targetLanguage:string};
type LocalAI={
 availability:(pair:Pair)=>Promise<string>;
 create:(pair:Pair)=>Promise<{translate:(s:string)=>Promise<string>,destroy:()=>void}>;
};
const key='ciaomind:desk:1';
const empty=Array<string>(15).fill('');
export default function Desk({lang,data}:{lang:string,data:{t:string[],cards:string[][],steps:string[][]}}){
 const {t,cards,steps}=data;
 const [v,set]=useState(empty);
 const [aiReady,enable]=useState(false);
 const [busy,wait]=useState(false);
 const [translated,translate]=useState('');
 const [attach,include]=useState(false);
 const [error,warn]=useState(false);
 const pair={sourceLanguage:lang,targetLanguage:lang==='en'?'it':'en'};
 const api=()=> (window as Window & {Translator?:LocalAI}).Translator;
 useEffect(()=>{const ai=api();if(ai&&typeof ai.availability==='function')ai.availability(pair).then(s=>enable(s!=='unavailable')).catch(()=>{})},[lang]);
 async function localize(){
   const ai=api();if(!ai||busy||!v[4].trim())return;
   wait(true);warn(false);include(false);
   try{const model=await ai.create(pair);try{translate(await model.translate(v[4]))}finally{model.destroy()}}
   catch{warn(true)}finally{wait(false)}
 }
 const [message,tell]=useState('');
 useEffect(()=>{try{const a=JSON.parse(localStorage.getItem(key)||'null');
 if(Array.isArray(a)&&a.length===15&&a.every(x=>typeof x==='string')&&[2,6,5].every((n,i)=>Array.from({length:n},(_,j)=>String(j)).includes(a[i]||'0')))set(a)}catch{}},[]);
 function edit(i:number,value:string){if(i===4){translate('');include(false);warn(false)}set(old=>old.map((x,j)=>i===j?value:x));tell('')}
 function save(){try{localStorage.setItem(key,JSON.stringify(v));tell(t[23])}catch{tell(t[27])}}
 function clear(){if(window.confirm(t[24])){try{localStorage.removeItem(key);set(empty);translate('');include(false);warn(false);tell('')}catch{tell(t[27])}}}
 const line=Number(v[0]),role=Number(v[1]),step=Number(v[2]);
 const roles=cards.slice(2);
 const partners=[[0,5],[1,5],[2,5],[3,1],[3,5]][step].filter(i=>i!==role).map(i=>roles[i].join(' · ')).join(' / ');
 const fmt=new Intl.NumberFormat(lang,{style:'currency',currency:'EUR'});
 const money=(x:number|null)=>x===null?'—':fmt.format(x/100);
 const r=estimate(v.slice(10));
 const values=[money(r.sales),money(r.balance),r.units===null?'—':r.units<0?t[18]:String(r.units),money(r.cash)];
 const summary=[cards[line][0],t[2]+' · '+roles[role][0],t[3]+' · '+v[3],t[5]+' · '+steps[step][0],v[4],attach&&translated?'[AI · '+pair.targetLanguage+'] '+translated:''].join('\n');
 const notes=steps.map(([name],i)=>name+' · '+(v[i+5]||'—'));
 const totals=[15,16,17,14].map((n,i)=>t[n]+' · '+values[i]);
 const report=['CIAOMIND / '+t[19],new Date().toISOString().slice(0,10),summary,t[6]+' · '+partners,t[7],...notes,t[9]+' / EUR',...v.slice(10,14).map((x,i)=>t[i+10]+' · '+(x||'—')),...totals,t[32],'CIAOMIND V31 · 71 / 79 / 107'].join('\n\n');
 function download(){const url=URL.createObjectURL(new Blob(['\uFEFF',report],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='CIAOMIND-'+lang+'-'+new Date().toISOString().slice(0,10)+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 const ready=v[3].trim()&&v[4].trim();
 const mail='mailto:info@ciaomind.com?subject='+encodeURIComponent('CIAOMIND — '+cards[line][0])+'&body='+encodeURIComponent(summary);
 function pick(i:number,title:string,list:string[][]){return <label>{title}<select value={v[i]||'0'} onChange={e=>edit(i,e.target.value)}>{list.map(([name],j)=><option key={j} value={j}>{name}</option>)}</select></label>}
 return <div id="cm-desk">
 <div className="top"><a href={'/'+lang+'/'}>← CIAOMIND</a><span>HERITAGE ECONOMY OS</span></div>
 <h1>{t[0]}</h1><p>{t[1]}</p>
 <div className="paths">{cards.slice(0,2).map(([name,desc],i)=><button key={i} aria-pressed={i===line} onClick={()=>edit(0,String(i))}><b>{i===line?'✓ ':''}{name}</b>{desc}</button>)}</div>
 <div className="body"><div>
 <section><h2>01 / {t[19]}</h2><div className="pair">{pick(1,t[2],roles)}<label>{t[3]}<input maxLength={70} value={v[3]} onChange={e=>edit(3,e.target.value)}/></label></div>
 <label>{t[4]}<textarea disabled={busy} rows={4} maxLength={480} value={v[4]} onChange={e=>edit(4,e.target.value)}/></label>
 {aiReady&&<div className="hint"><p>{t[35]}</p><button disabled={busy||!v[4].trim()} onClick={localize}>{busy?'…':t[34]}</button>
 {error&&<p role="status">{t[36]}</p>}{translated&&<><label>AI → {pair.targetLanguage.toUpperCase()}<textarea rows={4} value={translated} onChange={e=>{translate(e.target.value);include(false)}}/></label><label><input type="checkbox" style={{width:'auto'}} checked={attach} onChange={e=>include(e.target.checked)}/> {t[37]}</label></>}</div>}
 {pick(2,t[5],steps)}<p>{steps[step][1]}</p><div className="hint"><b>{t[6]}</b>{partners}</div>
 <details><summary>{t[28]} · V31 / 79</summary>{['Biella · Como · Toscana','Carpi · Fermo · Tolentino','Belluno · Valenza · Sassuolo'].map((x,i)=><p key={i}>{t[29+i]} — {x}</p>)}</details></section>
 <section><h2>02 / {t[7]}</h2><p>{t[8]}</p>{steps.map(([name,desc],i)=><details key={i}><summary>{v[5+i].trim()?'●':'○'} {name}</summary><label>{desc}<textarea maxLength={600} rows={3} value={v[5+i]} onChange={e=>edit(5+i,e.target.value)}/></label></details>)}</section>
 <section><h2>03 / {t[9]}</h2><p>{t[32]}</p><div className="pair">{v.slice(10).map((x,i)=><label key={i}>{t[i+10]}{i?' (€)':''}<input inputMode={i?'decimal':'numeric'} maxLength={10} value={x} aria-invalid={!!x&&!(i?/^\d{1,7}([.,]\d{1,2})?$/:/^\d{1,6}$/).test(x)} placeholder={i?'0.00':'0'} onChange={e=>edit(10+i,e.target.value)}/></label>)}</div></section>
 </div><aside><h2>{t[19]}</h2><p className="brief">{summary}</p>
 <b>{t[7]} · {v.slice(5,10).filter(x=>x.trim()).length}/5</b>
 <div aria-live="polite">{values.map((x,i)=><div className="stat" key={i}>{t[[15,16,17,14][i]]}<b>{x}</b></div>)}</div>
 <button onClick={save}>{t[22]}</button><div role="status">{message}</div>
 <button onClick={download}>{t[20]}</button>
 {ready?<a className="mail" href={mail}>{t[21]} ↗</a>:<p>{t[33]}</p>}
 <p>{t[26]}</p><button className="clear" disabled={busy} onClick={clear}>{t[25]}</button>
 <p>V31 · 71 / 79 / 107</p></aside></div></div>
}