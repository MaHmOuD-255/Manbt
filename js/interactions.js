/* عرض المحتوى والتفاعلات لكل صفحة */
(() => {
  const {$,$$,esc,toast,modal,listing,store} = App;
  const D = window.DATA, page = document.body.dataset.page;
  const det = id => `disease-details.html?id=${id}`;
  const img = (src, alt) => `<img src="${src}" alt="${esc(alt)}" loading="lazy" width="400" height="300">`;

  const diseaseCard = d => `<article class="card hover col">${img(d.image,'رسم توضيحي: '+d.name)}<div class="body"><div class="flex gap-2 flex-wrap"><span class="tag">${d.type}</span><span class="tag">${d.crop}</span></div><h3>${d.name}</h3><p class="sci">${d.sci}</p><p class="muted">${d.desc}</p><a class="btn sm mt-auto self-start" href="${det(d.id)}">عرض التفاصيل</a></div></article>`;
  const researchCard = r => `<article class="card hover col"><div class="body"><div class="flex gap-2 flex-wrap"><span class="tag">${r.type}</span><span class="tag">${r.field}</span><span class="demo">سجل تجريبي</span></div><h3>${r.title}</h3><p class="muted">${r.abstract}</p><p class="text-sm muted mt-auto">${r.author}، <time datetime="${r.date}">${new Date(r.date).toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'})}</time></p><button type="button" class="btn sm ghost self-start" data-res="${r.id}">التفاصيل والمصدر</button></div></article>`;
  const articleCard = a => `<article class="card hover col">${img(a.image,a.title)}<div class="body"><span class="tag self-start">${D.cats[a.cat]}</span><h3>${a.title}</h3><p class="muted">${a.desc}</p><button type="button" class="btn sm ghost mt-auto self-start" data-art="${esc(a.title)}">اقرأ المدخل</button></div></article>`;
  const tile = (href, image, title, sub) => `<a class="card hover col" href="${href}">${img(image,'')}<div class="body !gap-0"><h3>${title}</h3><p class="sci">${sub}</p></div></a>`;

  function openResearch(id){
    const r = D.research.find(x=>x.id===id); if(!r) return;
    modal(r.title, `<p class="notice mb-3">سجل تجريبي مختلق لعرض التصميم. لا يمثل دراسة حقيقية.</p><p>${r.abstract}</p><table class="tbl mt-3"><tr><th>النوع</th><td>${r.type}</td></tr><tr><th>المؤلف</th><td>${r.author}</td></tr><tr><th>تاريخ النشر</th><td>${r.date}</td></tr><tr><th>المصدر</th><td>مستودع منبت التجريبي</td></tr><tr><th>المرجع</th><td>لا يوجد DOI أو رقم مرجعي</td></tr><tr><th>كلمات مفتاحية</th><td>${r.keywords.join('، ')}</td></tr></table><button type="button" class="btn sm mt-4" data-save="${r.id}">حفظ في قائمتي</button>`);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-art]');
    if(a){ const x = D.encyclopedia.find(i=>i.title===a.dataset.art); modal(x.title, `<img class="rounded-xl w-full mb-3" src="${x.image}" alt=""><p class="sci">${x.en}</p><p class="mt-2"><strong>${x.desc}</strong></p><p>${x.body}</p><p class="notice mt-3">محتوى تعليمي تجريبي لم يخضع لمراجعة علمية بعد.</p>${x.link?`<a class="btn sm mt-3" href="${x.link}">قراءة المزيد</a>`:''}`); }
    const r = e.target.closest('[data-res]'); if(r) openResearch(r.dataset.res);
    const s = e.target.closest('[data-save]');
    if(s){ const list = store.get('saved',[]); if(!list.includes(s.dataset.save)) list.push(s.dataset.save); store.set('saved',list); toast('حُفظ السجل في قائمتك على هذا المتصفح'); }
  });

  if(page==='index'){
    $('#home-subjects').innerHTML = D.subjects.slice(0,4).map(s=>tile(`library.html?q=${encodeURIComponent(s.name)}`,s.image,s.name,s.en)).join('');
    $('#home-diseases').innerHTML = [0,2,6].map(i=>diseaseCard(D.diseases[i])).join('');
    $('#home-crops').innerHTML = [0,3,4,10].map(i=>tile(`crops.html#${D.crops[i].id}`,D.crops[i].image,D.crops[i].name,D.crops[i].sci)).join('');
    $('#home-research').innerHTML = D.research.slice(0,3).map(researchCard).join('');
    $('#home-latest').innerHTML = [5,15,20].map(i=>articleCard(D.encyclopedia[i])).join('');
    const box = $('#mini-q');
    const opts = ['الجذر','الورقة','الزهرة'];
    const draw = () => box.innerHTML = `<h3>سؤال سريع: أي جزء من النبات هو الموقع الرئيسي للبناء الضوئي؟</h3>${opts.map(o=>`<button type="button" class="option" data-o="${o}">${o}</button>`).join('')}<p id="mini-fb" aria-live="polite"></p>`;
    draw();
    box.onclick = e => {
      if(e.target.closest('[data-again]')) return draw();
      const b = e.target.closest('[data-o]'); if(!b) return;
      $$('[data-o]',box).forEach(x=>{ x.disabled=true; if(x.dataset.o==='الورقة') x.classList.add('right'); });
      const ok = b.dataset.o==='الورقة'; if(!ok) b.classList.add('wrong');
      $('#mini-fb').innerHTML = `<strong>${ok?'إجابة صحيحة.':'إجابة غير صحيحة.'}</strong> خلايا الورقة غنية بالبلاستيدات الخضراء. <button type="button" class="link" data-again>أعد المحاولة</button>`;
    };
  }

  if(page==='library'){
    const cats=[...new Set(D.subjects.map(s=>s.cat))];
    listing({grid:'#grid',items:D.subjects,search:'#q',count:'#count',text:s=>[s.name,s.en,s.desc,...s.topics].join(' '),
      filters:[{key:'cat',el:'#f-cat',options:cats.map(c=>[c,c]),test:(s,v)=>s.cat===v}],
      render:s=>`<article class="card hover col">${img(s.image,s.name)}<div class="body"><span class="tag self-start">${s.cat}</span><h3>${s.name}</h3><p class="sci">${s.en}</p><p class="muted">${s.desc}</p><div class="mt-auto flex flex-wrap gap-2"><button type="button" class="btn sm ghost" data-topics="${s.id}">الموضوعات</button><a class="btn sm" href="${s.link}">استكشف</a></div></div></article>`});
    $('#grid').addEventListener('click',e=>{ const b=e.target.closest('[data-topics]'); if(!b) return; const s=D.subjects.find(x=>x.id===b.dataset.topics);
      modal(`موضوعات ${s.name}`,`<ul class="list-disc pr-5">${s.topics.map(t=>`<li>${t}</li>`).join('')}</ul><a class="btn sm mt-4" href="${s.link}">${s.linkText}</a>`); });
  }

  if(page==='encyclopedia')
    listing({grid:'#grid',items:D.encyclopedia,search:'#q',count:'#count',text:a=>[a.title,a.en,a.desc,a.body].join(' '),render:articleCard,
      filters:[{key:'cat',el:'#f-cat',options:Object.entries(D.cats),test:(a,v)=>a.cat===v}]});

  if(page==='diseases'){
    const crops=[['wheat','القمح'],['rice','الأرز'],['tomato','الطماطم'],['potato','البطاطس'],['cotton','القطن'],['faba','الفول'],['grape','العنب'],['citrus','الموالح']];
    listing({grid:'#grid',items:D.diseases,search:'#q',count:'#count',text:d=>[d.name,d.sci,d.crop,d.desc].join(' '),render:diseaseCard,
      filters:[{key:'crop',el:'#f-crop',all:'كل المحاصيل',options:crops,test:(d,v)=>d.cropKey.split(' ').includes(v)},
               {key:'type',el:'#f-type',all:'كل الأنواع',options:[...new Set(D.diseases.map(d=>d.type))].map(t=>[t,t]),test:(d,v)=>d.type===v}]});
  }

  if(page==='crops'){
    const card = c => `<article class="card col" id="${c.id}">${img(c.image,c.name)}<div class="body"><span class="tag self-start">${c.cat}</span><h3>${c.name}</h3><p class="sci">${c.sci}</p><table class="tbl"><tr><th>الحرارة</th><td><bdi>${c.temp}</bdi></td></tr><tr><th>الموسم</th><td>${c.season}</td></tr><tr><th>التربة</th><td>${c.soil}</td></tr><tr><th>المياه</th><td>${c.water}</td></tr></table><button type="button" class="btn sm mt-auto self-start" data-crop="${c.id}">الأمراض والمقالات</button></div></article>`;
    listing({grid:'#grid',items:D.crops,search:'#q',count:'#count',text:c=>[c.name,c.sci,c.cat,c.soil].join(' '),render:card,
      filters:[{key:'cat',el:'#f-cat',options:[...new Set(D.crops.map(c=>c.cat))].map(c=>[c,c]),test:(c,v)=>c.cat===v}]});
    const open = id => { const c=D.crops.find(x=>x.id===id); if(!c) return; const r=D.research.find(x=>x.id===c.article);
      const ds=c.diseases.map(i=>D.diseases.find(d=>d.id===i));
      modal(c.name, `<p class="sci">${c.sci}</p><p>ينمو في حرارة <bdi>${c.temp}</bdi>. التربة المناسبة: ${c.soil}. الاحتياج المائي: ${c.water}.</p><h3 class="mt-4">أمراض شائعة</h3>${ds.length?`<ul class="list-disc pr-5">${ds.map(d=>`<li><a class="link" href="${det(d.id)}">${d.name}</a></li>`).join('')}</ul>`:'<p class="muted">لم تُضف مقالات أمراض لهذا المحصول بعد. <a class="link" href="diseases.html">تصفح الدليل</a></p>'}<h3 class="mt-4">مقالات ذات صلة</h3><p><a class="link" href="research.html?q=${encodeURIComponent(r.title)}">${r.title}</a> <span class="demo">تجريبي</span></p>`); };
    $('#grid').addEventListener('click',e=>{ const b=e.target.closest('[data-crop]'); if(b) open(b.dataset.crop); });
    const go = () => { const id=location.hash.slice(1); if(!id) return; setTimeout(()=>{ document.getElementById(id)?.scrollIntoView(); open(id); },320); };
    go(); addEventListener('hashchange',go);
  }

  if(page==='research'){
    const opt = k => [...new Set(D.research.map(r=>r[k]))].map(v=>[v,v]);
    listing({grid:'#grid',items:D.research,search:'#q',count:'#count',text:r=>[r.title,r.abstract,r.author,...r.keywords].join(' '),render:researchCard,
      filters:[{key:'type',el:'#f-type',options:opt('type'),test:(r,v)=>r.type===v},{key:'field',el:'#f-field',all:'كل المجالات',options:opt('field'),test:(r,v)=>r.field===v}]});
  }

  if(page==='disease-details'){
    const id = new URLSearchParams(location.search).get('id') || 'lateblight';
    const d = D.diseases.find(x=>x.id===id), box = $('#article');
    if(!d){ box.innerHTML = '<div class="wrap section"><div class="empty"><h1>لم نعثر على هذا المرض</h1><p class="muted">ربما تغير الرابط.</p><a class="btn mt-4" href="diseases.html">العودة إلى دليل الأمراض</a></div></div>'; return; }
    document.title = `${d.name} | منبت`;
    const list = a => `<ul class="list-disc pr-5">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
    const sec = [['symptoms','الأعراض',list(d.symptoms)],['cause','الكائن المسبب',`<p><bdi class="sci">${d.sci}</bdi></p><p>${d.cause}</p>`],['conditions','الظروف البيئية الملائمة',list(d.conditions)],
      ['cycle','تطور المرض',`<ol class="list-decimal pr-5">${d.cycle.map(x=>`<li>${x}</li>`).join('')}</ol>`],['prevention','طرق الوقاية',list(d.prevention)],
      ['control','الإدارة والمكافحة',`<p class="notice mb-3">إرشادات عامة غير معتمدة. لا تستخدم أي مبيد قبل الرجوع إلى مهندس زراعي مختص وتوصيات وزارة الزراعة الحالية.</p>${list(d.control)}`],
      ['hosts','النباتات المصابة',`<p>${d.crop}.</p>`],
      ['refs','مراجع علمية',`<p class="muted">مراجع عامة مقترحة للتحقق. لم تُراجع هذه المقالة التجريبية عليها بعد.</p><ul class="list-disc pr-5" dir="ltr" style="text-align:left"><li>Agrios, G. N. (2005). <i>Plant Pathology</i>, 5th ed. Elsevier Academic Press.</li><li>CABI Compendium (cabidigitallibrary.org)</li><li>American Phytopathological Society (apsnet.org)</li></ul>`]];
    box.innerHTML = `<div class="page-head"><div class="wrap"><nav class="crumbs" aria-label="مسار التنقل"><a href="index.html">الرئيسية</a><span>/</span><a href="diseases.html">أمراض النبات</a><span>/</span><span aria-current="page">${d.name}</span></nav><h1 class="mt-3">${d.name}</h1><p><bdi class="sci">${d.sci}</bdi></p><p><span class="demo">محتوى تجريبي للعرض</span></p></div></div>
      <div class="wrap section !pt-8 grid lg:grid-cols-[1fr_280px] gap-8 items-start"><article class="grid gap-8 min-w-0"><figure><img class="w-full rounded-2xl max-h-[460px] object-cover" src="${d.image}" alt="رسم توضيحي لأعراض ${d.name} مع تكبير للمسبب"><figcaption class="muted text-sm mt-2">رسم توضيحي مبسط وليس صورة تشخيصية.</figcaption></figure><p class="text-xl">${d.desc}</p>${sec.map(([k,t,h])=>`<section id="${k}"><h2 class="mb-2">${t}</h2>${h}</section>`).join('')}</article>
      <aside class="grid gap-4 lg:sticky lg:top-24"><div class="card"><nav class="body toc" aria-label="محتويات المقالة"><h3>في هذه المقالة</h3>${sec.map(([k,t])=>`<a href="#${k}">${t}</a>`).join('')}<button type="button" class="btn sm ghost mt-3" id="share">نسخ رابط المقالة</button><button type="button" class="btn sm ghost" id="print">طباعة</button></nav></div></aside></div>
      <section class="section alt"><div class="wrap"><h2 class="mb-6">أمراض ذات صلة</h2><div class="${'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'}">${d.related.map(r=>diseaseCard(D.diseases.find(x=>x.id===r))).join('')}</div></div></section>`;
    $('#print').onclick = () => print();
    $('#share').onclick = async () => { try{ await navigator.clipboard.writeText(location.href); toast('نُسخ رابط المقالة'); }catch{ toast('تعذر النسخ. انسخ الرابط من شريط العنوان'); } };
  }

  /* النماذج: تحقق في الواجهة فقط */
  const message = el => {
    const v = el.validity;
    if(el.id==='confirm' && el.value && el.value!==$('#password').value) return 'كلمتا المرور غير متطابقتين';
    if(el.type==='checkbox') return v.valueMissing ? 'يلزم الموافقة للمتابعة' : '';
    if(v.valueMissing || (el.required && !el.value.trim())) return 'هذا الحقل مطلوب';
    if(el.type==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value)) return 'اكتب بريداً صحيحاً مثل name@example.com';
    if(el.minLength>0 && el.value.trim().length<el.minLength) return `أدخل ${el.minLength} أحرف على الأقل`;
    return '';
  };
  const check = el => { const m=message(el); const out=document.getElementById(el.id+'-e'); if(out) out.textContent=m; el.setAttribute('aria-invalid',!!m); return !m; };
  $$('form[data-form]').forEach(form => {
    const fields = () => $$('input,textarea,select',form);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ok = fields().map(check);
      if(ok.includes(false)){ fields()[ok.indexOf(false)].focus(); toast('راجع الحقول المشار إليها'); return; }
      const btn = $('button.btn:not([type="button"])',form), label=btn.textContent; btn.disabled=true; btn.textContent='جارٍ التحقق';
      setTimeout(()=>{ btn.disabled=false; btn.textContent=label; form.reset(); fields().forEach(f=>f.removeAttribute('aria-invalid')); $('[data-success]',form).hidden=false; toast('تم بنجاح (عرض تجريبي)'); },700);
    });
    form.addEventListener('input', e => { $('[data-success]',form).hidden=true; if(e.target.getAttribute('aria-invalid')==='true') check(e.target); });
  });
  $$('[data-eye]').forEach(b => b.onclick = () => { const i=$('#'+b.dataset.eye), show=i.type==='password'; i.type=show?'text':'password'; b.setAttribute('aria-pressed',show); b.setAttribute('aria-label',show?'إخفاء كلمة المرور':'إظهار كلمة المرور'); b.innerHTML=`<i class="fa-solid fa-eye${show?'-slash':''}"></i>`; });
  if($('#forgot')) $('#forgot').onclick = () => modal('استعادة كلمة المرور','<p>استعادة كلمة المرور غير مفعلة في النموذج الأولي لأنه لا توجد حسابات حقيقية.</p><a class="btn sm mt-3" href="contact.html">تواصل معنا</a>');
})();
