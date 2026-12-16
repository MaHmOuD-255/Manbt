/* وظائف عامة: السمة، الإشعارات، النوافذ، البحث */
const App = (() => {
  const store = {
    get(k, d){ try { const v = localStorage.getItem('agri_'+k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v){ try { localStorage.setItem('agri_'+k, JSON.stringify(v)); } catch {} }
  };
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  /* توحيد الحروف العربية لتحسين البحث */
  const norm = s => String(s).toLowerCase().replace(/[ً-ٟـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();
  const matches = (text, q) => norm(q).split(/\s+/).every(w => norm(text).includes(w));

  function toast(msg){
    let box = $('#toasts');
    if(!box){ box = document.createElement('div'); box.id='toasts'; box.setAttribute('role','status'); box.setAttribute('aria-live','polite'); document.body.append(box); }
    const t = document.createElement('div'); t.className='toast'; t.textContent=msg; box.append(t);
    setTimeout(() => t.remove(), 3800);
  }

  let lastFocus;
  function modal(title, html){
    let m = $('#modal');
    if(!m){
      m = document.createElement('div'); m.id='modal'; m.className='modal';
      m.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="flex items-start justify-between gap-4 mb-3"><h2 id="modal-title"></h2><button type="button" class="icon-btn" data-close aria-label="إغلاق"><i class="fa-solid fa-xmark"></i></button></div><div id="modal-body"></div></div>';
      document.body.append(m);
      m.addEventListener('click', e => { if(e.target === m || e.target.closest('[data-close]')) closeModal(); });
    }
    lastFocus = document.activeElement;
    $('#modal-title').textContent = title; $('#modal-body').innerHTML = html;
    m.classList.add('open'); document.body.style.overflow='hidden';
    $('[data-close]', m).focus();
  }
  function closeModal(){ const m=$('#modal'); if(!m) return; m.classList.remove('open'); document.body.style.overflow=''; lastFocus?.focus(); }
  document.addEventListener('keydown', e => {
    const m = $('#modal.open'); if(!m) return;
    if(e.key === 'Escape') closeModal();
    if(e.key === 'Tab'){
      const f = $$('a[href],button,input,select,textarea', m); if(!f.length) return;
      if(e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f.at(-1).focus(); }
      else if(!e.shiftKey && document.activeElement === f.at(-1)){ e.preventDefault(); f[0].focus(); }
    }
  });

  function toggleTheme(){
    const dark = document.documentElement.classList.toggle('dark');
    store.set('theme', dark ? 'dark' : 'light');
    document.dispatchEvent(new CustomEvent('themechange'));
    toast(dark ? 'تم تفعيل الوضع الداكن' : 'تم تفعيل الوضع الفاتح');
  }

  /* شبكة قابلة للبحث والتصفية */
  function listing({grid, items, render, text, filters=[], search, count}){
    const state = {q:''}; const params = new URLSearchParams(location.search);
    filters.forEach(f => {
      const el = $(f.el); state[f.key] = params.get(f.key) || 'all';
      const opts = [['all', f.all || 'الكل'], ...f.options];
      if(el.tagName === 'SELECT'){
        el.innerHTML = opts.map(([v,l]) => `<option value="${v}">${l}</option>`).join('');
        el.value = state[f.key]; el.onchange = () => { state[f.key]=el.value; draw(); };
      } else {
        el.innerHTML = opts.map(([v,l]) => `<button type="button" class="chip" data-v="${v}" aria-pressed="${v===state[f.key]}">${l}</button>`).join('');
        el.onclick = e => { const b=e.target.closest('[data-v]'); if(!b) return; state[f.key]=b.dataset.v; $$('[data-v]',el).forEach(x=>x.setAttribute('aria-pressed', x===b)); draw(); };
      }
    });
    const input = search && $(search);
    if(input){ input.value = params.get('q') || ''; state.q = input.value; input.addEventListener('input', () => { state.q = input.value; draw(); }); }
    const box = $(grid);
    function draw(){
      const out = items.filter(it => (!state.q || matches(text(it), state.q)) && filters.every(f => state[f.key]==='all' || f.test(it, state[f.key])));
      box.innerHTML = out.length ? out.map(render).join('') : '<div class="empty"><i class="fa-solid fa-seedling text-3xl brand" aria-hidden="true"></i><h3 class="mt-3">لا توجد نتائج مطابقة</h3><p class="muted">جرّب كلمة أخرى أو أزل عوامل التصفية.</p><button type="button" class="btn sm mt-3" data-reset>عرض كل المحتوى</button></div>';
      if(count) $(count).textContent = `عدد النتائج: ${out.length}`;
    }
    box.addEventListener('click', e => {
      if(!e.target.closest('[data-reset]')) return;
      state.q=''; if(input) input.value='';
      filters.forEach(f => { state[f.key]='all'; const el=$(f.el); if(el.tagName==='SELECT') el.value='all'; else $$('[data-v]',el).forEach(x=>x.setAttribute('aria-pressed', x.dataset.v==='all')); });
      draw();
    });
    box.innerHTML = '<div class="skeleton"></div>'.repeat(3);
    setTimeout(draw, 250);
  }
  return {store,$,$$,esc,norm,matches,toast,modal,closeModal,toggleTheme,listing};
})();
