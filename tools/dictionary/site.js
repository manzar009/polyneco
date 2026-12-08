/* ---- Dictionary: every course word + everyday words, only in the languages you pick ---- */
(function(){const st=document.createElement('style');st.textContent=DICT_CSS+'.dxgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;align-items:start;margin-top:18px}.dxsite .dxlg{margin:4px 0 16px}.dxsite .dxlg .dxl .flag{width:24px;height:24px}.dxsite .dxday{max-width:420px}.dxsite .dxtop{margin-top:10px}.dxsite h3.dxh{font-size:20px;font-weight:1000;margin:22px 0 4px}';document.head.appendChild(st)})();
function vWords(v){const ui=UI(),all=Object.keys(LANGS).filter(l=>DICT.LANGS.includes(l));
 if(!Array.isArray(S.dictLangs)||!S.dictLangs.length)S.dictLangs=[L()];
 const show=()=>all.filter(l=>S.dictLangs.includes(l));
 v.innerHTML=`<div class="dxsite"><div class="dxlg"><span style="font-weight:900;color:var(--mute);font-size:14px;margin-right:4px">${esc(dictT('pick',ui))}</span>${all.map(l=>`<button class="dxl ${S.dictLangs.includes(l)?'on':''}" data-dl="${l}">${flag(l,'r')}${esc(LANGS[l].name)}</button>`).join('')}</div>
  <label class="search">${ic('search')}<input id="q" placeholder="${esc(dictT('search',ui))}" autocomplete="off" spellcheck="false"></label><div id="dg"></div></div>`;
 const box=v.querySelector('#dg'),inp=v.querySelector('#q');let topic='',tm=0;
 const opts={flagFn:l=>flag(l,'r'),spk:IC.speaker(),esc,lgName:l=>LANGS[l]?LANGS[l].name:l};
 const srch=()=>[...new Set([...show(),'en',ui].filter(l=>DICT.LANGS.includes(l)))];
 const bind=()=>$$('[data-say]',box).forEach(b=>b.addEventListener('click',()=>{say(b.dataset.say,b.dataset.l);BUDDY&&BUDDY.set('happy',800)}));
 const grid=rs=>`<div class="dxgrid">${rs.map(r=>dictCardHTML(r,show(),ui,inp.value.trim(),opts)).join('')}</div>`;
 const draw=()=>{const q=inp.value.trim();
  if(q){topic='';const rs=dictSearch(q,srch());box.innerHTML=rs.length?grid(rs):`<p class="lead">${esc(dictT('none',ui))}</p>`}
  else if(topic){box.innerHTML=`<h3 class="dxh"><button class="btn sm ghost" id="tb">${ic('back')}</button> ${esc(dictTopicName(topic,ui))}</h3>`+grid(dictTopicList(topic));box.querySelector('#tb').addEventListener('click',()=>{topic='';draw()})}
  else{const di=dictDaily();box.innerHTML=`<h3 class="dxh">${esc(dictT('topics',ui))}</h3><div class="dxtop">${dictTopics().map(t=>`<button data-t="${t}" style="--c:${DICT_TC[t]||'#F07A1F'}">${esc(dictTopicName(t,ui))}</button>`).join('')}</div>
   ${di>=0?`<h3 class="dxh">${esc(dictT('today',ui))}</h3><div class="dxday">${dictCardHTML({i:di},show(),ui,'',opts)}</div>`:''}<div class="dxcred">${esc(dictT('credit',ui))}</div>`;
   $$('[data-t]',box).forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.t;draw()}))}
  bind()};
 const load=()=>{box.innerHTML=`<p class="lead">${esc(dictT('loading',ui))}</p>`;dictLoad(srch()).then(draw).catch(()=>{box.innerHTML=`<p class="lead">${esc(dictT('failed',ui))}</p>`})};
 v.querySelectorAll('[data-dl]').forEach(b=>b.addEventListener('click',()=>{const l=b.dataset.dl,on=S.dictLangs.includes(l);if(on&&S.dictLangs.length===1)return;S.dictLangs=on?S.dictLangs.filter(x=>x!==l):[...S.dictLangs,l];save();b.classList.toggle('on',!on);load()}));
 inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(DICT.meta)draw()},140)});
 load()}
