/* نموذج نبات طماطم إجرائي باستخدام Three.js مع بديل ثنائي الأبعاد */
(() => {
  const {$,$$} = App;
  const PARTS = {
    root:{name:'الجذر',en:'Root',color:'#efe3c4',desc:'يثبت النبات في التربة ويمتص الماء والأملاح المعدنية عبر الشعيرات الجذرية.',facts:['الجذر الرئيسي تتفرع منه جذور جانبية','الشعيرات الجذرية تزيد مساحة الامتصاص كثيراً','القلنسوة تحمي القمة النامية'],q:'لماذا يضر تمزيق الشعيرات الجذرية عند نقل الشتلات؟'},
    stem:{name:'الساق',en:'Stem',color:'#4d8a3c',desc:'يحمل الأوراق والأزهار، وتمر فيه حزم وعائية تنقل الماء والغذاء.',facts:['الخشب (Xylem) ينقل الماء إلى أعلى','اللحاء (Phloem) ينقل السكريات','العقدة هي موضع خروج الورقة'],q:'ماذا يحدث للنبات إذا انسدت أوعية الخشب كما في الذبول الوعائي؟'},
    leaf:{name:'الورقة',en:'Leaf',color:'#3f8a4f',desc:'المصنع الرئيسي للغذاء: تلتقط الضوء وتقوم بالبناء الضوئي.',facts:['ورقة الطماطم مركبة من عدة وريقات','الثغور تنظم تبادل الغازات والنتح','النسيج العمادي غني بالبلاستيدات الخضراء'],q:'لماذا تقلل إصابات التبقع من المحصول حتى لو لم تصب الثمار؟'},
    flower:{name:'الزهرة',en:'Flower',color:'#f2c230',desc:'عضو التكاثر. زهرة الطماطم خنثى وتميل إلى التلقيح الذاتي.',facts:['البتلات صفراء وعددها غالباً خمس أو أكثر','الأسدية تكوّن مخروطاً حول القلم','الحرارة المرتفعة تسبب تساقط الأزهار'],q:'ما فائدة اهتزاز الأزهار في الزراعات المحمية؟'},
    fruit:{name:'الثمرة',en:'Fruit',color:'#d8432f',desc:'تنشأ من المبيض بعد الإخصاب. ثمرة الطماطم نباتياً ثمرة لبّية (Berry).',facts:['تحتوي على البذور داخل حجرات','يتلون الناضج بصبغة الليكوبين','تذبذب الري يسبب تشقق الثمار'],q:'لماذا تُعد الطماطم ثمرة من الناحية النباتية؟'}
  };
  const info = $('#info'), btns = $('#part-btns'), stage = $('#stage');
  let current=null, api=null;
  btns.innerHTML = Object.entries(PARTS).map(([k,p])=>`<button type="button" class="chip" data-part="${k}" aria-pressed="false">${p.name}</button>`).join('');
  const intro = () => info.innerHTML = '<h2>اختر جزءاً من النبات</h2><p class="muted">اضغط على الأزرار أعلاه أو على النبات نفسه لعرض شرحه.</p><img class="rounded-xl" src="assets/images/c-tomato.svg" alt="">';
  function select(k){
    const p=PARTS[k]; if(!p) return; current=k;
    info.innerHTML = `<h2>${p.name} <bdi class="sci">${p.en}</bdi></h2><p>${p.desc}</p><ul class="list-disc pr-5">${p.facts.map(f=>`<li>${f}</li>`).join('')}</ul><p class="notice"><strong>فكّر:</strong> ${p.q}</p><a class="btn sm self-start" href="study-tools.html">اختبر معلوماتك</a>`;
    $$('[data-part]').forEach(e=>{ const on=e.dataset.part===k; e.setAttribute('aria-pressed',on); e.classList.toggle('on',on); });
    api?.focus(k);
  }
  btns.onclick = e => { const b=e.target.closest('[data-part]'); if(b) select(b.dataset.part); };
  intro();

  function fallback(){
    api=null; $('#tools').hidden=true;
    const g=(k,body)=>`<g class="fallback-part" data-part="${k}" tabindex="0" role="button" aria-label="${PARTS[k].name}">${body}</g>`;
    const leaf=(x,y,r)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C24 -34 76 -30 108 0C76 30 24 34 0 0Z" fill="#3f8a4f"/>`;
    stage.innerHTML = `<p class="absolute top-3 inset-x-3 text-center notice">تعذر تشغيل العرض ثلاثي الأبعاد على هذا الجهاز. هذا رسم تفاعلي بديل.</p><svg viewBox="0 0 400 480" class="w-full h-full pt-16" role="group" aria-label="رسم تفاعلي للنبات"><rect x="30" y="350" width="340" height="120" rx="14" fill="#8a6444"/>${g('root','<path d="M200 352V455M200 370L130 430M200 380L275 440M165 400L140 455M240 412L250 462" stroke="#efe3c4" stroke-width="8" fill="none" stroke-linecap="round"/>')}${g('stem','<path d="M200 355C190 260 212 190 198 60" stroke="#4d8a3c" stroke-width="16" fill="none" stroke-linecap="round"/>')}${g('leaf',leaf(200,290,-160)+leaf(203,240,-20)+leaf(201,170,-155)+leaf(200,110,-30))}${g('flower',[0,72,144,216,288].map(a=>`<ellipse cx="120" cy="86" rx="10" ry="22" fill="#f2c230" transform="rotate(${a} 120 105)"/>`).join('')+'<circle cx="120" cy="105" r="10" fill="#b07a12"/><path d="M130 105Q170 80 199 100" stroke="#4d8a3c" stroke-width="5" fill="none"/>')}${g('fruit','<path d="M201 205Q270 200 280 260" stroke="#4d8a3c" stroke-width="5" fill="none"/><circle cx="280" cy="285" r="30" fill="#d8432f"/><circle cx="245" cy="262" r="19" fill="#e2852f"/>')}</svg>`;
    const pick=e=>{ const t=e.target.closest('[data-part]'); if(t) select(t.dataset.part); };
    stage.onclick=pick; stage.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); pick(e); } };
    if(current) select(current);
  }

  function build(){
    const T=window.THREE, small=matchMedia('(max-width:640px)').matches, calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2)); stage.append(renderer.domElement);
    renderer.domElement.setAttribute('aria-label','نموذج ثلاثي الأبعاد لنبات الطماطم');
    const scene=new T.Scene(), camera=new T.PerspectiveCamera(38,1,.1,100);
    scene.add(new T.HemisphereLight(0xffffff,0x5a4a35,.85));
    const sun=new T.DirectionalLight(0xfff3d6,.75); sun.position.set(4,8,5); scene.add(sun);
    const fill=new T.DirectionalLight(0xe8ffe0,.45); fill.position.set(-5,3,4); scene.add(fill);
    const controls=new T.OrbitControls(camera,renderer.domElement);
    controls.enableDamping=true; controls.enablePan=false; controls.minDistance=4; controls.maxDistance=22; controls.maxPolarAngle=Math.PI*.62; controls.autoRotateSpeed=1.4;
    const plant=new T.Group(); scene.add(plant);
    const V=(x,y,z)=>new T.Vector3(x,y,z), meshes=[], sway=[];
    const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.75,side:T.DoubleSide,...extra});
    const mats={}; for(const k in PARTS) mats[k]=mat(PARTS[k].color);
    const add=(geo,m,part,parent=plant)=>{ const o=new T.Mesh(geo,m); o.userData.part=part; parent.add(o); if(part) meshes.push(o); return o; };
    const tube=(pts,r,part,parent)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,r,8,false),mats[part],part,parent);
    const ball=(p,r,m,part,parent)=>{ const o=add(new T.SphereGeometry(r,20,16),m,part,parent); o.position.copy(p); return o; };

    const rest=()=>{ for(const n in mats){ mats[n].emissive.set(n==='leaf'?'#163d20':'#000000'); mats[n].emissiveIntensity=1; } };
    rest();

    /* أصيص مقطوع يُظهر الجذور */
    const soil=add(new T.CylinderGeometry(2,1.5,2.1,48,1,true,Math.PI*.6,Math.PI*1.12),mat('#8a6444'),null); soil.position.y=-1.05;
    const base=add(new T.CircleGeometry(1.5,40),mat('#5d412b'),null); base.rotation.x=-Math.PI/2; base.position.y=-2.1;
    const top=add(new T.RingGeometry(.22,2,48,1,Math.PI*.1,Math.PI*1.12),mat('#4a3426'),null); top.rotation.x=-Math.PI/2;
    tube([V(0,0,0),V(.05,-.6,.05),V(-.05,-1.2,0),V(.02,-1.95,.05)],.11,'root');
    for(let i=0;i<9;i++){
      const a=i*2.4, y=-.15-i*.14, r=.6+(i%3)*.25;
      const end=V(Math.cos(a)*r,y-.55,Math.sin(a)*r), mid=V(Math.cos(a)*r*.55,y-.18,Math.sin(a)*r*.55);
      tube([V(0,y,0),mid,end],.055,'root');
      tube([mid,V(mid.x*1.3+.12,mid.y-.28,mid.z*1.3)],.028,'root');
    }
    const trunk=new T.CatmullRomCurve3([V(0,0,0),V(.08,1,.03),V(-.07,2.1,0),V(.05,3.2,-.03),V(0,4.3,0)]);
    add(new T.TubeGeometry(trunk,60,.11,10,false),mats.stem,'stem');
    ball(V(0,4.3,0),.11,mats.stem,'stem');

    /* وريقة منحنية */
    const shape=new T.Shape(); shape.moveTo(0,0); shape.bezierCurveTo(.2,.38,.65,.34,1,0); shape.bezierCurveTo(.65,-.34,.2,-.38,0,0);
    const leafGeo=new T.ShapeGeometry(shape,14); const pos=leafGeo.attributes.position;
    for(let i=0;i<pos.count;i++){ const x=pos.getX(i), y=pos.getY(i); pos.setZ(i,y*y*.8-x*x*.18); }
    leafGeo.rotateX(-Math.PI/2); leafGeo.computeVertexNormals();
    const vein=mat('#cfe6b8');
    function leaflet(parent,p,yaw,size){
      const g=new T.Group(); g.position.copy(p); g.rotation.set(.45,yaw,.08,'YXZ'); g.scale.setScalar(size*1.18); parent.add(g);
      add(leafGeo,mats.leaf,'leaf',g);
      add(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,.01,0),V(.45,-.02,0),V(.9,-.13,0)]),10,.012,5,false),vein,'leaf',g);
    }
    [[.75,0,1.1],[1.35,2.5,1.15],[2,4.4,1.05],[2.65,1.1,.95],[3.3,3.4,.85],[3.95,5.4,.65]].forEach(([y,a,s],i)=>{
      const g=new T.Group(); g.position.copy(trunk.getPointAt(y/4.3)); g.rotation.y=a; plant.add(g); sway.push([g,i]);
      tube([V(0,0,0),V(.6*s,.32*s,0),V(1.25*s,.34*s,0)],.045,'stem',g);
      leaflet(g,V(1.2*s,.34*s,0),0,.9*s);
      [[.55,.3],[.9,.35]].forEach(([x,h])=>{ leaflet(g,V(x*s,h*s,0),.95,.68*s); leaflet(g,V(x*s,h*s,0),-.95,.68*s); });
    });

    function flower(p){
      const g=new T.Group(); g.position.copy(p); plant.add(g);
      for(let i=0;i<6;i++){ const h=new T.Group(); h.rotation.y=i*Math.PI/3; g.add(h);
        const petal=add(new T.SphereGeometry(.15,12,8),mats.flower,'flower',h); petal.scale.set(1.5,.18,.55); petal.position.set(.21,0,0); petal.rotation.z=.25; }
      const cone=add(new T.ConeGeometry(.09,.26,10),mat('#b07a12'),'flower',g); cone.position.y=.13;
    }
    const tip=V(-1.15,4.35,.55);
    tube([trunk.getPointAt(.88),V(-.5,4.25,.3),tip],.035,'stem'); flower(tip);
    tube([V(-.5,4.25,.3),V(-.6,4.65,.1)],.025,'stem'); flower(V(-.6,4.65,.1));
    function fruit(p,r,color){
      const m=color?mat(color,{roughness:.35}):mats.fruit; m.roughness=.35;
      ball(p,r,m,'fruit').scale.y=.88;
      for(let i=0;i<5;i++){ const h=new T.Group(); h.position.copy(p).y+=r*.86; h.rotation.y=i*1.256; plant.add(h);
        const s=add(new T.ConeGeometry(.045,r*.9,5),mats.stem,'fruit',h); s.rotation.z=-1.75; s.position.x=r*.4; }
    }
    const hub=V(.75,2.55,.75);
    tube([trunk.getPointAt(.6),V(.45,2.8,.45),hub],.04,'stem');
    [[V(1.1,1.95,1),.36],[V(.45,1.85,1.15),.28,'#e2852f'],[V(1.25,2.45,.5),.2,'#8fae3e']].forEach(([p,r,c])=>{ tube([hub,V(p.x,p.y+r+.12,p.z),V(p.x,p.y+r*.8,p.z)],.022,'stem'); fruit(p,r,c); });

    /* التسميات */
    const anchors={root:V(.9,-1.1,.7),stem:V(-.03,3.05,.1),leaf:V(1.85,1.12,0),flower:tip,fruit:V(1.1,1.95,1.35)};
    const labels={}; for(const k in PARTS){ const b=document.createElement('button'); b.type='button'; b.className='label3d'; b.dataset.part=k; b.textContent=PARTS[k].name; b.onclick=()=>select(k); stage.append(b); labels[k]=b; }
    let showLabels=true, goal=null, fit=11.5;
    const home=()=>{ controls.target.set(0,1.2,0); camera.position.set(.45,.42,1).normalize().multiplyScalar(fit).add(controls.target); goal=null; };
    function resize(){ const w=stage.clientWidth,h=stage.clientHeight; renderer.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix(); fit=Math.max(11.5,8.2/camera.aspect); controls.maxDistance=fit*1.8; }
    resize(); home(); new ResizeObserver(resize).observe(stage);
    controls.addEventListener('start',()=>goal=null);

    /* اختيار بالضغط (مع تجاهل السحب) */
    const ray=new T.Raycaster(), mouse=new T.Vector2(); let down=null;
    const hit=e=>{ const r=renderer.domElement.getBoundingClientRect(); mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1); ray.setFromCamera(mouse,camera); return ray.intersectObjects(meshes,false)[0]?.object.userData.part; };
    renderer.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
    renderer.domElement.addEventListener('pointerup',e=>{ if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6){ const k=hit(e); if(k) select(k); } });
    renderer.domElement.addEventListener('pointermove',e=>{ if(e.pointerType==='mouse') renderer.domElement.style.cursor=hit(e)?'pointer':'grab'; });

    api={focus(k){ rest(); mats[k].emissive.set(PARTS[k].color); mats[k].emissiveIntensity=.35;
      const t=anchors[k].clone().multiplyScalar(.6); t.y=anchors[k].y*.75+.3;
      const dir=camera.position.clone().sub(controls.target).normalize();
      goal={t,p:t.clone().add(dir.multiplyScalar(fit*.88))};
      if(calm){ controls.target.copy(goal.t); camera.position.copy(goal.p); goal=null; } }};

    $('#tools').hidden=false;
    $('#tools').onclick=e=>{ const b=e.target.closest('[data-act]'); if(!b) return; const a=b.dataset.act; goal=null;
      const off=camera.position.clone().sub(controls.target);
      if(a==='in'||a==='out'){ off.setLength(T.MathUtils.clamp(off.length()*(a==='in'?.82:1.22),controls.minDistance,controls.maxDistance)); camera.position.copy(controls.target).add(off); }
      if(a==='left') camera.position.copy(controls.target).add(off.applyAxisAngle(V(0,1,0),Math.PI/6));
      if(a==='spin'){ controls.autoRotate=!controls.autoRotate; b.setAttribute('aria-pressed',controls.autoRotate); }
      if(a==='labels'){ showLabels=!showLabels; b.setAttribute('aria-pressed',showLabels); }
      if(a==='reset'){ home(); current=null; intro(); rest(); $$('[data-part]').forEach(x=>{x.setAttribute('aria-pressed',false);x.classList.remove('on');}); }
    };

    const v=V(0,0,0); let visible=true;
    new IntersectionObserver(([en])=>visible=en.isIntersecting).observe(stage);
    renderer.setAnimationLoop(t=>{
      if(!visible) return;
      if(!calm) sway.forEach(([g,i])=>g.rotation.z=Math.sin(t*.0011+i)*.028);
      if(goal){ controls.target.lerp(goal.t,.08); camera.position.lerp(goal.p,.08); if(camera.position.distanceTo(goal.p)<.02) goal=null; }
      controls.update(); renderer.render(scene,camera);
      for(const k in labels){ v.copy(anchors[k]).project(camera); const el=labels[k]; el.hidden=!showLabels||v.z>1; el.style.left=`${(v.x+1)/2*stage.clientWidth}px`; el.style.top=`${(1-v.y)/2*stage.clientHeight}px`; }
    });
    renderer.domElement.addEventListener('webglcontextlost',e=>{ e.preventDefault(); renderer.setAnimationLoop(null); fallback(); });
  }

  function start(){
    try{
      const c=document.createElement('canvas');
      if(!window.THREE?.OrbitControls || !(c.getContext('webgl2')||c.getContext('webgl'))) throw new Error('no-webgl');
      build(); $('#loader').remove();
    }catch(e){ console.warn('3D fallback:',e.message); fallback(); }
    const k=location.hash.slice(1); if(PARTS[k]) select(k);
  }
  setTimeout(start,60);
  addEventListener('hashchange',()=>select(location.hash.slice(1)));
})();
