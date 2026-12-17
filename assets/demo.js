'use strict';
// Local interaction only: no fetch, storage, analytics or message transmission.
document.querySelectorAll('[data-demo-form]').forEach(form=>{
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const result=form.querySelector('[role="status"]');
    result.textContent='Die Eingaben sind vollständig. Dies ist eine Designvorschau: Ihre Nachricht wurde nicht versendet oder gespeichert.';
    result.focus();
  });
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape')document.querySelectorAll('.mobile-nav[open]').forEach(menu=>{menu.open=false;menu.querySelector('summary').focus();});
});
