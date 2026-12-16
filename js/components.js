/* الشريط العلوي والتذييل المشتركان بين جميع الصفحات */
(() => {
  const {$,$$,modal,toast,toggleTheme,matches,esc} = App;
  const page = location.pathname.split('/').pop() || 'index.html';
  const main = [['index.html','الرئيسية'],['library.html','المكتبة']];
  const ency = [['encyclopedia.html','الموسوعة الزراعية'],['diseases.html','أمراض النبات'],['crops.html','المحاصيل']];
  const rest = [['interactive-lab.html','المختبر التفاعلي'],['research.html','البحث العلمي'],['study-tools.html','أدوات الدراسة']];
  const extra = [['about.html','عن المنصة'],['contact.html','تواصل معنا']];
  const cur = h => h===page || (h==='diseases.html' && page==='disease-details.html') ? ' aria-current="page"' : '';
  const links = a => a.map(([h,l]) => `<a class="nav-link" href="${h}"${cur(h)}>${l}</a>`).join('');
  const drop = (label, items) => `<div class="dropdown"><button type="button" class="nav-link" aria-expanded="false" aria-haspopup="true">${label} <i class="fa-solid fa-chevron-down text-xs" aria-hidden="true"></i></button><div class="menu">${links(items)}</div></div>`;

  $('#navbar').outerHTML = `<a class="skip" href="#main">انتقل إلى المحتوى</a>
  <header class="nav"><div class="wrap flex items-center justify-between gap-3 py-3">
    <a class="logo" href="index.html"><img src="assets/icons/favicon.svg" alt="">منبت</a>
    <nav class="hidden xl:flex items-center gap-1" aria-label="التنقل الرئيسي">${links(main)}${drop('الموسوعة',ency)}${links(rest)}${drop('المزيد',extra)}</nav>
    <div class="flex items-center gap-2">
      <button type="button" class="icon-btn" id="search-btn" aria-label="البحث في المنصة"><i class="fa-solid fa-magnifying-glass"></i></button>
      <button type="button" class="icon-btn" id="theme-btn" aria-label="تبديل الوضع الفاتح والداكن"><i class="fa-solid fa-circle-half-stroke"></i></button>
      <a class="btn sm !hidden sm:!inline-flex" href="login.html">تسجيل الدخول</a>
      <button type="button" class="icon-btn xl:!hidden" id="menu-btn" aria-label="القائمة" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
    </div></div>
    <nav class="mobile-menu xl:!hidden" id="mobile-menu" aria-label="قائمة الجوال"><div class="wrap py-3 grid sm:grid-cols-2 gap-1">${links([...main,...ency,...rest,...extra,['login.html','تسجيل الدخول'],['register.html','إنشاء حساب']])}</div></nav>
  </header>`;

  const col = (t, a) => `<div><h3 class="mb-2">${t}</h3><ul>${a.map(([h,l])=>`<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>`;
  $('#footer').outerHTML = `<footer class="footer"><div class="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
    <div><div class="logo mb-3"><img src="assets/icons/favicon.svg" alt="">منبت</div><p class="muted" style="color:#b7cdc0">منصة عربية للتعليم الزراعي والبحث العلمي. نموذج أولي للعرض.</p>
      <div class="flex gap-2 mt-4">${[['facebook-f','فيسبوك'],['x-twitter','إكس'],['youtube','يوتيوب'],['linkedin-in','لينكدإن']].map(([i,n])=>`<button type="button" class="icon-btn" data-social="${n}" aria-label="${n}"><i class="fa-brands fa-${i}"></i></button>`).join('')}</div></div>
    ${col('المحتوى',[...ency,['library.html','المكتبة التعليمية']])}
    ${col('التعلّم والبحث',rest)}
    ${col('المنصة',[...extra,['login.html','تسجيل الدخول'],['register.html','إنشاء حساب']])}
  </div><div class="wrap mt-8 pt-4 text-sm" style="border-top:1px solid #2b5543">© 2026 منبت. المحتوى تجريبي ولا يُعد توصية زراعية معتمدة.</div></footer>`;

  $('#theme-btn').onclick = toggleTheme;
  const mm = $('#mobile-menu'), mb = $('#menu-btn');
  const setMenu = o => { mm.classList.toggle('open',o); mb.setAttribute('aria-expanded',o); mb.innerHTML=`<i class="fa-solid fa-${o?'xmark':'bars'}"></i>`; };
  mb.onclick = () => setMenu(!mm.classList.contains('open'));
  const closeDrops = keep => $$('.dropdown').forEach(d => { if(d!==keep){ d.classList.remove('open'); $('button',d).setAttribute('aria-expanded',false); } });
  document.addEventListener('click', e => {
    const b = e.target.closest('.dropdown>button'); const d = b?.parentElement;
    closeDrops(d);
    if(d){ const o=d.classList.toggle('open'); b.setAttribute('aria-expanded',o); }
    const s = e.target.closest('[data-social]'); if(s) toast(`صفحة ${s.dataset.social} ستُضاف عند إطلاق المنصة`);
  });
  document.addEventListener('keydown', e => { if(e.key==='Escape'){ closeDrops(); setMenu(false); } });

  $('#search-btn').onclick = () => {
    const D = window.DATA;
    const index = [
      ...D.diseases.map(d=>[d.name,'مرض نباتي',`disease-details.html?id=${d.id}`,d.name+' '+d.sci+' '+d.crop]),
      ...D.crops.map(c=>[c.name,'محصول',`crops.html#${c.id}`,c.name+' '+c.sci]),
      ...D.subjects.map(s=>[s.name,'مادة علمية',`library.html?q=${encodeURIComponent(s.name)}`,s.name+' '+s.en]),
      ...D.encyclopedia.map(a=>[a.title,'موسوعة',`encyclopedia.html?q=${encodeURIComponent(a.title)}`,a.title+' '+a.en]),
      ...D.research.map(r=>[r.title,'سجل بحثي تجريبي',`research.html?q=${encodeURIComponent(r.title)}`,r.title])
    ];
    modal('البحث في المنصة', '<input class="input" id="gs" type="search" placeholder="مثال: القمح، اللفحة، Phytophthora" aria-label="كلمة البحث"><div id="gs-out" class="mt-3"></div>');
    const input = $('#gs'), out = $('#gs-out');
    const draw = () => {
      const q = input.value.trim();
      const res = q ? index.filter(i=>matches(i[3],q)).slice(0,10) : [];
      out.innerHTML = !q ? '<p class="muted">اكتب اسم مرض أو محصول أو مادة.</p>' : res.length ? res.map(r=>`<a class="flex justify-between gap-3 nav-link !whitespace-normal" href="${r[2]}"><span>${esc(r[0])}</span><span class="tag shrink-0">${r[1]}</span></a>`).join('') : '<p class="muted">لا توجد نتائج. جرّب كلمة أقصر.</p>';
    };
    input.oninput = draw; draw(); input.focus();
    out.onclick = e => { if(e.target.closest('a')) App.closeModal(); };
  };
})();
