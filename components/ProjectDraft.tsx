'use client';
import {useEffect} from 'react';

export default function ProjectDraft({lang}: {lang:string}) {
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>('#cm-project');
    if (!form) return;
    const role = form.querySelector('select')!;
    const brief = form.querySelector('textarea')!;
    const button = form.querySelector('button')!;
    button.disabled = false;
    function draft(event: Event) {
      event.preventDefault();
      if (!role.value || !brief.value.trim()) { brief.focus(); return; }
      const subject = encodeURIComponent('CIAOMIND — ' + role.value);
      const body = encodeURIComponent(role.value + '\r\n\r\n' + brief.value.trim());
      window.location.href = 'mailto:info@ciaomind.com?subject=' + subject + '&body=' + body;
    }
    form.addEventListener('submit', draft);
    return () => form.removeEventListener('submit', draft);
  }, [lang]);
  return null;
}
