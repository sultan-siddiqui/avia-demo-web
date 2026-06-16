(function(){
  const html=document.documentElement;
  const $=(s,r=document)=>r.querySelector(s);
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const phone=/^(?:\+966|00966|966|0)?5\d{8}$/;
  const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate(form){
    let ok=true;
    $$('[required]',form).forEach(field=>{
      const err=field.closest('.form-field')?.querySelector('.field-error');
      let valid=field.type==='checkbox'?field.checked:String(field.value).trim()!=='';
      if(valid&&field.type==='email')valid=email.test(field.value.trim());
      if(valid&&field.dataset.phone==='true')valid=phone.test(field.value.replace(/[\s-]/g,''));
      field.setAttribute('aria-invalid',String(!valid));
      if(err)err.textContent=valid?'':(html.lang==='ar'?'يرجى إدخال قيمة صحيحة.':'Please enter a valid value.');
      if(!valid)ok=false;
    });
    return ok;
  }

  function initForms(){
    $$('form[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{
      e.preventDefault();
      if(!validate(form)){window.AviaToast?.(html.lang==='ar'?'يرجى مراجعة الحقول المطلوبة.':'Please review the required fields.');return;}
      const btn=form.querySelector('[type="submit"]'); if(btn){btn.disabled=true;btn.dataset.original=btn.textContent;btn.textContent=html.lang==='ar'?'جارٍ الإرسال...':'Sending...';}
      setTimeout(()=>{
        form.querySelector('.form-success')?.classList.add('show');
        window.AviaToast?.(html.lang==='ar'?'تم استلام طلبك التجريبي بنجاح.':'Your demo request has been captured successfully.');
        form.reset(); if(btn){btn.disabled=false;btn.textContent=btn.dataset.original;}
      },800);
    }));
  }

  function initBooking(){
    const form=$('#bookingForm'); if(!form)return;
    let step=1; const max=5; const summary={};
    const show=()=>{
      $$('.booking-step',form).forEach(s=>s.classList.toggle('active',Number(s.dataset.step)===step));
      $$('.booking-progress span',form).forEach((s,i)=>s.classList.toggle('active',i<step));
      $('.booking-prev',form).style.visibility=step===1?'hidden':'visible';
      $('.booking-next',form).style.display=step===max?'none':'inline-flex';
      $('.booking-submit',form).style.display=step===max?'inline-flex':'none';
      if(step===max)renderSummary();
    };
    $$('.choice-card',form).forEach(card=>card.addEventListener('click',()=>{
      const group=card.dataset.group; $$(`.choice-card[data-group="${group}"]`,form).forEach(c=>c.classList.remove('selected'));card.classList.add('selected');summary[group]=html.lang==='ar'?(card.dataset.ar||card.textContent.trim()):(card.dataset.en||card.textContent.trim());
    }));
    $('.booking-next',form)?.addEventListener('click',()=>{
      const current=$(`.booking-step[data-step="${step}"]`,form); const required=$$('[required]',current);
      const choices=$$('.choice-card',current); let valid=true;
      if(choices.length){const groups=[...new Set(choices.map(c=>c.dataset.group))];valid=groups.every(g=>choices.some(c=>c.dataset.group===g&&c.classList.contains('selected')));} 
      required.forEach(f=>{if(!f.value)valid=false;});
      if(!valid){window.AviaToast?.(html.lang==='ar'?'أكمل الخيارات المطلوبة للمتابعة.':'Complete the required selections to continue.');return;}
      step=Math.min(max,step+1);show();
    });
    $('.booking-prev',form)?.addEventListener('click',()=>{step=Math.max(1,step-1);show();});
    function renderSummary(){
      $$('input,select,textarea',form).forEach(f=>{if(f.name&&f.value)summary[f.name]=f.value;});
      const box=$('.booking-summary',form); if(box)box.innerHTML=Object.entries(summary).map(([k,v])=>`<div style="display:flex;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--line);padding:.65rem 0"><strong>${k.replaceAll('-',' ')}</strong><span>${v}</span></div>`).join('');
    }
    form.addEventListener('submit',e=>{e.preventDefault();if(!validate(form))return;$('.booking-step[data-step="5"]',form).innerHTML=`<span class="kicker">${html.lang==='ar'?'تم تأكيد الطلب':'Request confirmed'}</span><h2 class="display-lg" style="margin:1rem 0">${html.lang==='ar'?'شكراً، سنتواصل معك قريباً.':'Thank you. Our property advisor will contact you shortly.'}</h2><p>${html.lang==='ar'?'هذه تجربة واجهة فقط ولا يتم إرسال البيانات إلى خادم.':'This is a front-end demo; no data is transmitted to a server.'}</p><a href="index.html" class="btn-luxe">${html.lang==='ar'?'العودة للرئيسية':'Return home'}</a>`;});
    show();
  }

  document.addEventListener('DOMContentLoaded',()=>{initForms();initBooking();});
})();
