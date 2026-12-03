/* ===== Dictionary (all course words + everyday words), in the languages you have added ===== */
(function(){const st=document.createElement('style');st.textContent=DICT_CSS+'.dxapp{padding:0 20px 30px}.dxhead{padding:6px 20px 10px}';document.head.appendChild(st)})();
function dictionary(mine=false){if(mine)return myWordsList();
 const ui=uiL(),show=(S.langs&&S.langs.length?S.langs:[L()]).filter(l=>DICT.LANGS.includes(l)),srch=[...new Set([...show,'en',ui].filter(l=>DICT.LANGS.includes(l)))];
 const d=screen(`<div class="subhead"><button class="iconbtn" id="bk">${ic('back')}</button><h2 class="h2">Dictionary</h2><span></span></div>
  <div class="dxhead"><div class="dxlg"><span class="tiny muted b">${esc(dictT('showing',ui))}</span>${show.map(l=>flag(l)).join('')}</div></div>
  <label class="field" style="margin:0 20px">${ic('search')}<input id="q" placeholder="${esc(dictT('search',ui))}" aria-label="Search" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
  <div class="scroll col mt12 dxapp" id="dl"></div>`,'');
 const list=$('#dl',d),inp=$('#q',d);let topic='',tm=0;
 const opts={flagFn:l=>flag(l),spk:IC.speaker(),esc,lgName:l=>LANGS[l]?LANGS[l].name:l};
 const bind=()=>$$('[data-say]',list).forEach(b=>b.onclick=e=>{e.stopPropagation();Sound.tap();const l=b.dataset.l;speak(b.dataset.say,(LANGS[l]&&LANGS[l].code)||'en-US');b.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:300})});
 const cards=rs=>rs.map(r=>dictCardHTML(r,show,ui,inp.value.trim(),opts)).join('');
 const home=()=>{const di=dictDaily();
  list.innerHTML=`${di>=0?`<div class="dxday"><h3>${ic('star')} ${esc(dictT('today',ui))}</h3>${dictCardHTML({i:di},show,ui,'',opts)}</div>`:''}
   <div class="sechead" style="padding:0"><h2 class="h2">${esc(dictT('topics',ui))}</h2></div>
   <div class="dxtop">${dictTopics().map(t=>`<button data-t="${t}" style="--c:${DICT_TC[t]||'#F07A1F'}">${esc(dictTopicName(t,ui))}</button>`).join('')}</div>
   <div class="dxcred">${esc(dictT('credit',ui))}</div>`;
  $$('[data-t]',list).forEach(b=>b.onclick=()=>{Sound.tap();topic=b.dataset.t;draw()});bind()};
 const draw=()=>{const q=inp.value.trim();
  if(q){topic='';const rs=dictSearch(q,srch);list.innerHTML=rs.length?cards(rs):`<div class="empty">${esc(dictT('none',ui))}</div>`}
  else if(topic){list.innerHTML=`<div class="row" style="gap:8px"><button class="iconbtn" id="tb">${ic('back')}</button><h2 class="h2">${esc(dictTopicName(topic,ui))}</h2></div>`+cards(dictTopicList(topic));$('#tb',list).onclick=()=>{topic='';draw()}}
  else return home();
  bind();list.scrollTop=0};
 list.innerHTML=`<div class="empty">${esc(dictT('loading',ui))}</div>`;
 dictLoad(srch).then(draw).catch(()=>{list.innerHTML=`<div class="empty">${esc(dictT('failed',ui))}</div>`});
 inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(DICT.meta)draw()},140)};
 $('#bk',d).onclick=()=>go('library')}
