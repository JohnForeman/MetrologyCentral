(function(){const $=s=>document.querySelector(s);const B=window.ATLAS_BASE||'/atlas/';
const esc=s=>(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sponsorEl=$('#atlas-sponsor');
const sponsorCat=sponsorEl&&sponsorEl.dataset.sponsorCategory||'';
const sponsorVendor=sponsorEl&&sponsorEl.dataset.sponsorVendor||'';
const caseBadge=sponsorEl&&sponsorEl.dataset.sponsorCaseBadge||'HALCON case';
const fitBadge=sponsorEl&&sponsorEl.dataset.sponsorFitBadge||'HALCON cases';
const showSponsor=on=>{if(!sponsorEl)return;sponsorEl.classList.toggle('is-hidden',!on)};
const sponsorStrip=$('#atlas-sponsor-strip');
const syncSponsorStrip=on=>{if(!sponsorStrip)return;let anyVisible=false;sponsorStrip.querySelectorAll('.spons-strip-item').forEach(it=>{const hide=!!(on&&it.dataset.sponsorCategory===sponsorCat);it.classList.toggle('is-hidden',hide);if(!hide)anyVisible=true});sponsorStrip.classList.toggle('is-hidden',!anyVisible)};
const updateSponsorCount=n=>{if(!sponsorEl)return;const el=sponsorEl.querySelector('.spons-count');if(el)el.textContent=n};
fetch(B+'cases.json').then(r=>r.json()).then(C=>{
 const fill=(sel,vals)=>{const el=$(sel);if(!el)return;[...new Set(vals)].sort().forEach(v=>{if(![...el.options].some(o=>o.value===v))el.add(new Option(v,v))})};
 const caseCard=(c,mark)=>`<a class="atlas-card${mark?' halcon-case':''}" href="${B}${c.id}/"><span class="atlas-tag ${c.industry}">${c.industry}</span>${mark?`<span class="halcon-badge">${esc(caseBadge)}</span>`:''}${c.context!=='Production'?`<span class="atlas-tag">${esc(c.context)}</span>`:''}<h3>${esc(c.title)}</h3><p><b>Vendor:</b> ${esc(c.vendor)}<br><b>Part:</b> ${esc(c.part||'Not stated')}<br><b>Defect:</b> ${esc(c.defect_type)}</p><p class="atlas-res">${esc(c.reported_result)}</p></a>`;
 if($('#atlas-list')){fill('#industry',C.map(c=>c.industry));fill('#defect',C.flatMap(c=>c.defect_categories));fill('#part',C.map(c=>c.part_group));fill('#vendor',C.map(c=>c.vendor_group));
  const pre=window.ATLAS_PRESELECT||{};const u=new URLSearchParams(location.search);
  if(pre.defect&&$('#defect'))$('#defect').value=pre.defect;
  else if(u.get('defect')&&$('#defect'))$('#defect').value=u.get('defect');
  if(window.ATLAS_CATEGORY_PAGE&&sponsorCat&&$('#defect')){$('#defect').value=sponsorCat;$('#defect').disabled=true}
  const draw=()=>{const q=$('#q').value.toLowerCase(),i=$('#industry').value,d=window.ATLAS_CATEGORY_PAGE&&sponsorCat?sponsorCat:$('#defect').value,p=$('#part').value,v=$('#vendor').value;
   const r=C.filter(c=>(!i||c.industry==i)&&(!d||c.defect_categories.includes(d))&&(!p||c.part_group==p)&&(!v||c.vendor_group==v)&&(!q||JSON.stringify(c).toLowerCase().includes(q)));
   const activeCat=d;
   const sponsorOn=!!(sponsorEl&&activeCat&&activeCat===sponsorCat);
   showSponsor(sponsorOn);syncSponsorStrip(sponsorOn);
   if(sponsorOn)updateSponsorCount(r.filter(c=>c.vendor_group===sponsorVendor&&c.defect_categories.includes(sponsorCat)).length);
   const catHead=$('#atlas-cat-head'),catTitle=$('#atlas-cat-title');
   if(catHead&&catTitle){if(activeCat){catHead.classList.remove('is-hidden');catTitle.textContent=activeCat}else{catHead.classList.add('is-hidden');catTitle.textContent=''}}
   if($('#atlas-shown'))$('#atlas-shown').textContent=`Showing ${r.length} of ${C.length} cases`;
   $('#atlas-list').innerHTML=r.map(c=>caseCard(c,sponsorOn&&c.vendor_group===sponsorVendor&&c.defect_categories.includes(sponsorCat))).join('')||'<p>No matches.</p>'};
  document.querySelectorAll('.atlas-filters input,.atlas-filters select').forEach(e=>e.addEventListener('input',draw));draw()}
 if($('#fitout')){fill('#fd',C.flatMap(c=>c.defect_categories));
  const go=()=>{const i=$('#fi').value,d=$('#fd').value;if(!d){$('#fitout').innerHTML='';showSponsor(false);return}
   const r=C.filter(c=>c.defect_categories.includes(d)&&(!i||c.industry==i));const g={};r.forEach(c=>(g[c.vendor_group]=g[c.vendor_group]||[]).push(c));
   const sponsorOn=!!(sponsorEl&&d===sponsorCat);showSponsor(sponsorOn);
   if(sponsorOn)updateSponsorCount(r.filter(c=>c.vendor_group===sponsorVendor).length);
   $('#fitout').innerHTML=Object.entries(g).sort((a,b)=>b[1].length-a[1].length).map(([v,cs])=>{const mark=sponsorOn&&v===sponsorVendor;
    return`<div class="atlas-card${mark?' halcon-case':''}">${mark?`<span class="halcon-badge">${esc(fitBadge)}</span>`:''}<h3>${esc(v)} <span class="atlas-muted">(${cs.length} case${cs.length>1?'s':''})</span></h3><ul>${cs.map(c=>`<li><a href="${B}${c.id}/">${esc(c.part||c.title)}</a>: ${esc(c.reported_result)}</li>`).join('')}</ul></div>`}).join('')||'<p>No published cases yet.</p>'};
  $('#fi').oninput=go;$('#fd').oninput=go;const u=new URLSearchParams(location.search);if(u.get('defect')){$('#fd').value=u.get('defect');go()}}});})();
