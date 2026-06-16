(function(){
  const data=window.AVIA_DATA;
  const html=document.documentElement;
  const img=(key,alt='')=>`<img src="${data.images[key]||key}" alt="${alt}" loading="lazy" onerror="this.parentElement.classList.add('img-fallback');this.remove()">`;
  const projectName=p=>html.lang==='ar'?p.nameAr:p.nameEn;
  const projectDistrict=p=>html.lang==='ar'?p.districtAr:p.districtEn;
  const projectStatus=p=>html.lang==='ar'?p.statusAr:p.statusEn;

  function renderResidenceCards(items){
    const grid=document.querySelector('#residenceGrid'); if(!grid) return;
    grid.innerHTML=items.map(u=>{
      const p=data.projects.find(x=>x.id===u.project);
      return `<article class="residence-card reveal">
        <a href="project-detail.html?id=${p.id}" class="residence-card-media">${img(u.image,projectName(p))}</a>
        <div class="residence-card-body">
          <div class="residence-card-top"><span class="status-pill">${u.status==='available'?(html.lang==='ar'?'متاح':'Available'):u.status==='reserved'?(html.lang==='ar'?'محجوز':'Reserved'):(html.lang==='ar'?'مباع':'Sold')}</span><small>${u.id}</small></div>
          <h3 class="serif">${projectName(p)}</h3><p class="text-muted">${projectDistrict(p)} · ${html.lang==='ar'?u.typeAr:u.typeEn}</p>
          <div class="card-facts"><div><strong>${u.bedrooms}</strong><small>${html.lang==='ar'?'غرف نوم':'Bedrooms'}</small></div><div><strong>${u.bathrooms}</strong><small>${html.lang==='ar'?'دورات مياه':'Bathrooms'}</small></div><div><strong>${u.area}</strong><small>m²</small></div></div>
          <div class="card-actions"><span>${u.price}</span><a class="link-luxe" href="project-detail.html?id=${p.id}">${html.lang==='ar'?'التفاصيل':'Details'} <span>↗</span></a></div>
        </div></article>`;
    }).join('') || `<p>${html.lang==='ar'?'لا توجد نتائج مطابقة.':'No matching residences found.'}</p>`;
  }

  function initResidenceFilters(){
    const grid=document.querySelector('#residenceGrid'); if(!grid) return;
    const controls=[...document.querySelectorAll('[data-unit-filter]')];
    const apply=()=>{
      const values=Object.fromEntries(controls.map(c=>[c.dataset.unitFilter,c.value]));
      const filtered=data.units.filter(u=>{
        const p=data.projects.find(x=>x.id===u.project);
        return (!values.project||u.project===values.project)&&(!values.district||p.districtEn===values.district)&&(!values.bedrooms||String(u.bedrooms)===values.bedrooms)&&(!values.status||u.status===values.status)&&(!values.area||u.area>=Number(values.area));
      });
      renderResidenceCards(filtered);
    };
    controls.forEach(c=>c.addEventListener('change',apply));
    document.querySelector('.filter-reset')?.addEventListener('click',()=>{controls.forEach(c=>c.value='');apply();});
    renderResidenceCards(data.units.filter(u=>u.status!=='sold'));
    window.addEventListener('avia:language',apply);
  }

  function renderProjectGrid(items){
    const grid=document.querySelector('#projectsGrid'); if(!grid) return;
    grid.innerHTML=items.map(p=>`<a href="project-detail.html?id=${p.id}" class="project-card reveal" data-status="${p.statusEn.toLowerCase().replaceAll(' ','-')}" data-district="${p.districtEn}">
      ${img(p.image,projectName(p))}<div class="project-card-content"><span class="status-pill" style="color:var(--ivory);border-color:rgba(255,255,255,.4)">${projectStatus(p)}</span><h2 class="project-card-title">${projectName(p)}</h2><p>${projectDistrict(p)} · ${html.lang==='ar'?p.typeAr:p.typeEn}</p><span class="link-luxe">${html.lang==='ar'?'عرض المشروع':'View development'} ↗</span></div></a>`).join('');
  }

  function initProjectFilters(){
    const grid=document.querySelector('#projectsGrid'); if(!grid) return;
    const controls=[...document.querySelectorAll('[data-project-filter]')];
    const apply=()=>{
      const values=Object.fromEntries(controls.map(c=>[c.dataset.projectFilter,c.value]));
      renderProjectGrid(data.projects.filter(p=>(!values.status||p.statusEn===values.status)&&(!values.district||p.districtEn===values.district)&&(!values.type||p.typeEn.includes(values.type))));
    };
    controls.forEach(c=>c.addEventListener('change',apply));
    document.querySelector('#projectReset')?.addEventListener('click',()=>{controls.forEach(c=>c.value='');apply();});
    renderProjectGrid(data.projects);
    window.addEventListener('avia:language',apply);
  }

  function initProjectDetail(){
    const mount=document.querySelector('[data-project-detail]'); if(!mount) return;
    const params=new URLSearchParams(location.search); const id=params.get('id')||'avia-8'; const p=data.projects.find(x=>x.id===id)||data.projects[0];
    const render=()=>{
      const set=(selector,en,ar)=>{document.querySelectorAll(selector).forEach(el=>{el.dataset.en=en;el.dataset.ar=ar;el.textContent=html.lang==='ar'?ar:en;});};
      document.title=`${p.nameEn} | Avia`;
      const heroImg=document.querySelector('.project-hero-image'); if(heroImg) heroImg.src=data.images[p.image]||p.image;
      set('.project-title',p.nameEn,p.nameAr); set('.project-location',`${p.districtEn}, Riyadh`,`${p.districtAr}، الرياض`); set('.project-status',p.statusEn,p.statusAr); set('.project-type',p.typeEn,p.typeAr); set('.project-description',p.descriptionEn,p.descriptionAr);
      const facts=document.querySelector('#projectFacts'); if(facts) facts.innerHTML=[
        [p.units,'Residences','وحدة سكنية'],[p.buildings,'Buildings','مبانٍ'],[p.areaRange,'Area range','نطاق المساحات'],[p.bedrooms,'Bedrooms','غرف النوم'],[html.lang==='ar'?p.completionAr:p.completionEn,'Completion','التسليم']
      ].map(([v,en,ar])=>`<div class="project-fact"><strong>${v}</strong><small data-en="${en}" data-ar="${ar}">${html.lang==='ar'?ar:en}</small></div>`).join('');
      const hidden=document.querySelector('input[name="project"]'); if(hidden) hidden.value=p.nameEn;
    };
    render();
    window.addEventListener('avia:language',render);
  }

  function initFloorplan(){
    const svg=document.querySelector('.floorplan-svg'); if(!svg) return;
    const tooltip=document.querySelector('.floorplan-tooltip');
    svg.querySelectorAll('.room').forEach(room=>{
      room.addEventListener('mousemove',e=>{tooltip.style.display='block';tooltip.style.left=`${e.offsetX+20}px`;tooltip.style.top=`${e.offsetY+20}px`;tooltip.textContent=html.lang==='ar'?room.dataset.ar:room.dataset.en;});
      room.addEventListener('mouseleave',()=>tooltip.style.display='none');
      room.addEventListener('click',()=>{svg.querySelectorAll('.room').forEach(r=>r.classList.remove('active'));room.classList.add('active');});
    });
    document.querySelectorAll('[data-plan]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-plan]').forEach(x=>x.classList.toggle('active',x===btn));window.AviaToast?.(html.lang==='ar'?`تم عرض ${btn.dataset.planAr}`:`Showing ${btn.dataset.planEn}`);}));
  }

  document.addEventListener('DOMContentLoaded',()=>{initResidenceFilters();initProjectFilters();initProjectDetail();initFloorplan();});
})();
