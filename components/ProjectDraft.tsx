'use client';
import {useEffect} from 'react';

type Pair={sourceLanguage:string,targetLanguage:string};
type LocalAI={
 availability:(pair:Pair)=>Promise<string>;
 create:(pair:Pair)=>Promise<{translate:(s:string)=>Promise<string>,destroy:()=>void}>;
};
export default function ProjectDraft({lang}: {lang:string}) {
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>('#cm-project');
    if (!form) return;
    const role = form.querySelector('select')!;
    const brief = form.querySelector('textarea')!;
    const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const interest=form.querySelector<HTMLInputElement>('#cm-interest')!;
    const panel=form.querySelector<HTMLElement>('#cm-ai')!;
    const ai=(window as Window & {Translator?:LocalAI}).Translator;
    const trigger=panel.querySelector('button')!;
    const note=panel.querySelector('span')!;
    const output=panel.querySelector('div')!;
    const translation=output.querySelector('textarea')!;
    const attach=output.querySelector('input')!;
    const pair={sourceLanguage:lang,targetLanguage:lang==='en'?'it':'en'};
    let active=true;
    let version=0;
    function reset(){version++;output.hidden=true;attach.checked=false;translation.value='';note.textContent='';}
    brief.addEventListener('input',reset);
    if(ai && typeof ai.availability==="function" && typeof ai.create==="function"){
      ai.availability(pair).then(state=>{if(active && state!=='unavailable') panel.hidden=false;}).catch(()=>{});
      trigger.onclick=async()=>{
        reset();
        const current=version;
        const text=brief.value.trim();
        if(!text){brief.focus();return;}
        trigger.disabled=true;note.textContent='…';
        try{
          const translator=await ai.create(pair);
          try{
            const result=await translator.translate(text);
            if(active && current===version){
              translation.value=result;output.hidden=false;note.textContent='';
            }
          }finally{translator.destroy();}
        }catch{if(active && current===version)note.textContent=note.dataset.error||'';}
        finally{trigger.disabled=false;}
      };
    }
    button.disabled = false;
    function draft(event: Event) {
      event.preventDefault();
      if (!role.value || !brief.value.trim()) { brief.focus(); return; }
      const subject = encodeURIComponent('CIAOMIND — ' + (interest.checked?'Partnership request — ':'') + role.value);
      const body = encodeURIComponent(role.value + '\r\n\r\n' + brief.value.trim() + (attach.checked && !output.hidden?'\r\n\r\n[AI · '+pair.targetLanguage+']\r\n'+translation.value.trim():''));
      window.location.href = 'mailto:info@ciaomind.com?subject=' + subject + '&body=' + body;
    }
    form.addEventListener('submit', draft);
    return () => {active=false;trigger.onclick=null;brief.removeEventListener('input',reset);form.removeEventListener('submit',draft);};
  }, [lang]);
  return null;
}
