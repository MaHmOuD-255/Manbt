/* الاختبار وبطاقات المراجعة والملاحظات ومتابعة التقدم */
(() => {
  const {$,$$,esc,store,toast,modal} = App;
  const Q = [
    ['أي نسيج ينقل الماء من الجذور إلى الأوراق؟',['اللحاء','الخشب','البشرة','الكولنشيمة'],1,'الخشب (Xylem) ينقل الماء والأملاح، واللحاء ينقل نواتج البناء الضوئي.'],
    ['ما المسبب المرضي للفحة المتأخرة في البطاطس؟',['Alternaria solani','Puccinia triticina','Phytophthora infestans','Meloidogyne'],2,'المسبب من أشباه الفطريات Phytophthora infestans.'],
    ['ينتقل فيروس تجعد واصفرار أوراق الطماطم أساساً بواسطة:',['الذبابة البيضاء','المنّ','النيماتودا','دودة ورق القطن'],0,'الناقل هو ذبابة Bemisia tabaci.'],
    ['أي من هذه العناصر يدخل في تركيب جزيء الكلوروفيل؟',['البوتاسيوم','المغنيسيوم','الحديد','الكالسيوم'],1,'المغنيسيوم هو الذرة المركزية. الحديد يلزم لتكوينه لكنه ليس جزءاً منه.'],
    ['أي قوام تربة يحتفظ بأكبر قدر من الماء الكلي؟',['رملي','رملي طميي','طيني','حصوي'],2,'المسام الدقيقة في الطين تحتفظ بماء أكثر، وإن لم يكن كله متاحاً للنبات.'],
    ['ما الغاز الذي يمتصه النبات في البناء الضوئي؟',['الأكسجين','ثاني أكسيد الكربون','النيتروجين','الهيدروجين'],1,'يثبت النبات ثاني أكسيد الكربون وينتج السكر ويطلق الأكسجين.'],
    ['عقد الجذور في الفول تحتوي عادة على:',['بكتيريا Rhizobium','فطر Alternaria','فيروس','نيماتودا نافعة'],0,'تثبت الريزوبيا نيتروجين الهواء في علاقة تكافلية.'],
    ['ما الذي لا يُعد ضلعاً في مثلث المرض؟',['العائل','المسبب','البيئة','السعر'],3,'أضلاع المثلث: العائل القابل والمسبب الممرض والبيئة المناسبة.']
  ];
  let i=0, score=0, answered=false, log=[];
  const box = $('#quiz');
  function question(){
    answered=false; const [q,o]=Q[i];
    box.innerHTML = `<div class="flex justify-between muted"><span>السؤال ${i+1} من ${Q.length}</span><span>النتيجة: ${score}</span></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${i}" aria-label="تقدم الاختبار"><span style="width:${i/Q.length*100}%"></span></div><h2 class="!text-2xl mt-2" id="qt" tabindex="-1">${q}</h2>${o.map((t,k)=>`<button type="button" class="option" data-k="${k}"><bdi>${t}</bdi></button>`).join('')}<div id="fb" aria-live="polite"></div>`;
  }
  function result(){
    const pct = Math.round(score/Q.length*100);
    store.set('best', Math.max(pct, store.get('best',0))); store.set('attempts', store.get('attempts',0)+1);
    box.innerHTML = `<h2>نتيجتك: ${score} من ${Q.length} (${pct}%)</h2><p>${pct>=80?'أداء ممتاز.':pct>=50?'أداء جيد، راجع الأسئلة التي أخطأت فيها.':'تحتاج إلى مراجعة، ابدأ ببطاقات المراجعة ثم أعد الاختبار.'}</p><ul class="grid gap-2">${Q.map((q,k)=>`<li class="notice !border-[var(--line)]"><i class="fa-solid ${log[k]?'fa-check brand':'fa-xmark'}" aria-hidden="true"></i> <span class="sr-only">${log[k]?'صحيح':'خطأ'}:</span> ${q[0]}<br><span class="muted">الإجابة: <bdi>${q[1][q[2]]}</bdi></span></li>`).join('')}</ul><button type="button" class="btn self-start" data-restart>أعد الاختبار</button>`;
    progress(); toast('حُفظت نتيجتك');
  }
  box.addEventListener('click', e => {
    if(e.target.closest('[data-restart]')){ i=score=0; log=[]; return question(); }
    if(e.target.closest('[data-next]')){ i++; if(i<Q.length){ question(); $('#qt').focus(); } else result(); return; }
    const b=e.target.closest('[data-k]'); if(!b||answered) return; answered=true;
    const [,,a,why]=Q[i], ok=+b.dataset.k===a; if(ok) score++; log[i]=ok;
    $$('[data-k]',box).forEach(x=>{ x.disabled=true; if(+x.dataset.k===a) x.classList.add('right'); }); if(!ok) b.classList.add('wrong');
    $('#fb').innerHTML = `<p class="mb-3"><strong>${ok?'إجابة صحيحة.':'إجابة غير صحيحة.'}</strong> ${why}</p><button type="button" class="btn" data-next>${i===Q.length-1?'عرض النتيجة':'السؤال التالي'}</button>`;
  });

  /* البطاقات */
  const cards = [['Xylem','الخشب: نسيج ينقل الماء والأملاح.'],['Phloem','اللحاء: ينقل نواتج البناء الضوئي.'],['Stomata','الثغور: فتحات لتبادل الغازات والنتح.'],['Meristem','النسيج المرستيمي: خلايا دائمة الانقسام.'],['Pathogen','المسبب الممرض: كائن أو فيروس يحدث المرض.'],['Field capacity','السعة الحقلية: الماء المتبقي بعد صرف الزائد بالجاذبية.']];
  let c=0, known=new Set(store.get('known',[]));
  function flash(){
    const [f,b]=cards[c];
    $('#flash').innerHTML = `<p class="muted mb-2">بطاقة ${c+1} من ${cards.length}، أتقنت ${known.size}</p><button type="button" class="flip" aria-live="polite" aria-label="اقلب البطاقة: ${f}"><span class="flip-in block"><span class="face"><bdi class="text-3xl font-bold">${f}</bdi><span class="muted mt-3">اضغط لعرض المعنى</span></span><span class="face back" aria-hidden="true"><span class="text-xl">${b}</span></span></span></button><div class="flex flex-wrap gap-2 mt-4 justify-center"><button type="button" class="btn ghost" data-c="prev">السابقة</button><button type="button" class="btn" data-c="know">${known.has(c)?'إلغاء الإتقان':'أتقنتها'}</button><button type="button" class="btn ghost" data-c="next">التالية</button></div>`;
  }
  $('#flash').onclick = e => {
    const fl=e.target.closest('.flip');
    if(fl){ const on=fl.classList.toggle('on'); const [f,b]=cards[c]; fl.setAttribute('aria-label', on?b:`اقلب البطاقة: ${f}`); return; }
    const a=e.target.closest('[data-c]')?.dataset.c; if(!a) return;
    if(a==='know'){ known.has(c)?known.delete(c):known.add(c); store.set('known',[...known]); progress(); }
    else c=(c+(a==='next'?1:-1)+cards.length)%cards.length;
    flash();
  };

  /* الملاحظات */
  let notes = store.get('notes',[]);
  const drawNotes = () => { $('#notes').innerHTML = notes.length ? notes.map((n,k)=>`<li class="card"><div class="body !flex-row items-start justify-between"><p class="whitespace-pre-wrap break-words min-w-0">${esc(n)}</p><button type="button" class="icon-btn" data-del="${k}" aria-label="حذف الملاحظة"><i class="fa-solid fa-trash"></i></button></div></li>`).join('') : '<li class="empty"><p class="muted">لا توجد ملاحظات بعد. اكتب أول ملاحظة أعلاه.</p></li>'; };
  $('#note-form').onsubmit = e => { e.preventDefault(); const v=$('#note').value.trim(); $('#note-err').textContent = v?'':'اكتب نص الملاحظة أولاً'; if(!v) return; notes.unshift(v); store.set('notes',notes); $('#note').value=''; drawNotes(); progress(); toast('حُفظت الملاحظة'); };
  $('#notes').onclick = e => { const b=e.target.closest('[data-del]'); if(!b) return; notes.splice(+b.dataset.del,1); store.set('notes',notes); drawNotes(); progress(); toast('حُذفت الملاحظة'); };

  /* التقدم */
  const lessons = ['الخلية النباتية','أنسجة النقل','البناء الضوئي','مثلث المرض','قوام التربة','طرق الري'];
  let done = store.get('lessons',[]);
  function progress(){
    const pct = Math.round(done.length/lessons.length*100);
    $('#progress').innerHTML = `<h2>تقدمك الدراسي</h2><p>أكملت ${done.length} من ${lessons.length} دروس (${pct}%)</p><div class="bar"><span style="width:${pct}%"></span></div>${lessons.map((l,k)=>`<label class="flex gap-3 items-center"><input type="checkbox" data-l="${k}" ${done.includes(k)?'checked':''}> ${l}</label>`).join('')}<table class="tbl"><tr><th>أفضل نتيجة في الاختبار</th><td>${store.get('best',0)}%</td></tr><tr><th>عدد المحاولات</th><td>${store.get('attempts',0)}</td></tr><tr><th>بطاقات أتقنتها</th><td>${known.size} من ${cards.length}</td></tr><tr><th>ملاحظات محفوظة</th><td>${notes.length}</td></tr></table><button type="button" class="btn ghost sm self-start" data-wipe>مسح تقدمي</button>`;
  }
  $('#progress').addEventListener('change', e => { const k=e.target.dataset.l; if(k===undefined) return; done = e.target.checked ? [...done,+k] : done.filter(x=>x!==+k); store.set('lessons',done); progress(); $(`[data-l="${k}"]`).focus(); });
  $('#progress').addEventListener('click', e => {
    if(!e.target.closest('[data-wipe]')) return;
    modal('مسح التقدم','<p>سيُمسح تقدم الدروس ونتائج الاختبار والبطاقات. تبقى ملاحظاتك.</p><button type="button" class="btn mt-4" id="yes">نعم، امسح</button>');
    $('#yes').onclick = () => { done=[]; known=new Set(); ['lessons','known'].forEach(k=>store.set(k,[])); store.set('best',0); store.set('attempts',0); App.closeModal(); progress(); flash(); toast('مُسح التقدم'); };
  });

  /* التبويبات */
  const tabs = $$('[role="tab"]');
  const select = t => { tabs.forEach(x=>{ const on=x===t; x.setAttribute('aria-selected',on); x.tabIndex=on?0:-1; document.getElementById(x.getAttribute('aria-controls')).hidden=!on; }); };
  tabs.forEach((t,k)=>{ t.onclick=()=>select(t); t.onkeydown=e=>{ const step=e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0; if(step){ const n=tabs[(k+step+tabs.length)%tabs.length]; select(n); n.focus(); } }; });
  select(tabs[0]); question(); flash(); drawNotes(); progress();
})();
