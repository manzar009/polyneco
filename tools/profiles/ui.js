/* ===== Profiles: progress follows the unit's name, not its place in the list =====
   A course update can add, move or replace units. Progress of a unit that is not in this version is kept in S.kept
   and comes back if the unit does. The main app and Alpha have different courses but share the profile. */
const PF_APP='@@APP@@',PF_OTHER=PF_APP==='app'?'alpha':'app',PF_KANA=6;
function pfIds(){const o={};Object.keys(UNITS).forEach(lv=>{const n={};(UNITS[lv]||[]).forEach((u,i)=>{const b=lv+'|'+(u&&u.name||i);n[b]=(n[b]||0)+1;o[unitKey(lv,i)]=n[b]>1?b+'#'+n[b]:b})});return o}
function pfNames(){const lg=L(),p=S.prog[lg];if(!p||!S.pn)return;const n=S.pn[lg]=S.pn[lg]||{};let ids=null;for(const k in p)if(!n[k]){ids=ids||pfIds();n[k]=ids[k]||k}}
const pfShift=(o,by)=>{const r=JSON.parse(JSON.stringify(o)),ja=r.ja;if(ja){r.ja={};Object.keys(ja).forEach(k=>{const [lv,i]=k.split('-');if(lv!=='A1'||!/^\d+$/.test(i))r.ja[k]=ja[k];else if(+i+by>=0)r.ja['A1-'+(+i+by)]=ja[k]})}return r};
const pfOr=(a,b)=>a&&b?a.map((x,i)=>x||b[i]?1:0):a||b;
function pfCourses(){const lang=S.lang;
 if(!S.pn){/* saves from before profiles only know a unit's place, so each app keeps the reading it had */
  S.pn={};const f=PF.first;if(f){
   if(PF_APP==='app'){const a=f.kana?f.prog:pfShift(f.prog,PF_KANA);if(a.ja)Object.keys(a.ja).forEach(k=>{if(/^B/.test(k)&&!f.lv.includes(k.split('-')[0]))delete a.ja[k]});S.pos={alpha:a};if(f.kana){S.prog=pfShift(S.prog,-PF_KANA);if(S.recent.ja)S.recent.ja=[]}}
   else S.pos={app:f.kana?pfShift(f.prog,-PF_KANA):f.prog}}}
 const mine=S.pos&&S.pos[PF_APP];S.kept=S.kept||{};
 try{new Set([...Object.keys(S.prog),...Object.keys(S.kept),...Object.keys(mine||{})]).forEach(lg=>{if(!LANGS[lg])return;S.lang=lg;
  const ids=pfIds(),old=S.prog[lg]||{},nm=S.pn[lg]||{},all=Object.assign({},S.kept[lg]),where={};
  Object.keys(old).forEach(k=>{const id=nm[k]||ids[k]||k;all[id]=pfOr(all[id],old[k])});
  const own=mine&&mine[lg]||{};Object.keys(own).forEach(k=>{const id=ids[k];if(id)all[id]=pfOr(all[id],own[k])});
  const prog={},pn={};Object.keys(ids).forEach(k=>{const id=ids[k];where[id]=k;if(all[id]){prog[k]=all[id];pn[k]=id;delete all[id]}});
  if(S.recent[lg])S.recent[lg]=S.recent[lg].map(k=>where[nm[k]||ids[k]]).filter(Boolean);
  S.prog[lg]=prog;S.pn[lg]=pn;S.kept[lg]=all})}finally{S.lang=lang}
 if(mine)delete S.pos[PF_APP];
 PF.ready=true;save()}
/* the same profile open in two tabs: take the newer progress instead of writing over it */
addEventListener('storage',e=>{if(!PF.off&&e.key===PF_PRE+PF.id&&e.newValue)PF.merge(e.key)});
function pfKeep(){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}}

/* the sign-up pop-up: a name and a cat make a profile */
function profileSheet(mode='upgrade',t){
 const add=mode==='add',coats=(add?DEFAULT().coats:S.coats).slice(0,8);let coat=add?'black':S.coat;if(!coats.includes(coat))coats[coats.length-1]=coat;
 const v=sheet(`<div class="c"><div class="pfcat" id="pfc"></div><h2 class="h2 mt8">${t||(add?'Add a profile':'Make your profile')}</h2><p class="small muted b mt8">Your lessons, fish and streak are saved in your profile on this phone. They stay when the app updates.</p></div>
  <label class="field mt16">${ic('paw')}<input id="pfn" maxlength="24" placeholder="Your name" autocomplete="nickname" aria-label="Your name" value="${add||S.guest?'':esc(S.name)}"></label>
  <div class="pfcoats mt12">${coats.map(k=>`<button class="${k===coat?'on':''}" data-coat="${k}" aria-label="${esc(COATNAME[k]||k)}" aria-pressed="${k===coat}">${av(k,'happy',44)}</button>`).join('')}</div>
  <div class="col mt16" style="gap:10px"><button class="btn block" id="pfok">Save my profile</button>${mode==='upgrade'?'<button class="btn ghost block" id="pfno">Not now</button>':''}${mode==='signup'?'<button class="btn ghost block" id="pfhave">I already have a profile</button>':''}</div>`,{center:true});
 catIn($('#pfc',v),{state:'happy',wander:false});const n=$('#pfn',v);
 $$('[data-coat]',v).forEach(b=>b.onclick=()=>{coat=b.dataset.coat;Sound.tap();$$('[data-coat]',v).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)})});
 if($('#pfno',v))$('#pfno',v).onclick=()=>v.close();if($('#pfhave',v))$('#pfhave',v).onclick=()=>{v.close();profilesScreen()};
 n.onkeydown=e=>{if(e.key==='Enter')$('#pfok',v).click()};
 $('#pfok',v).onclick=()=>{const name=n.value.trim();if(!name){Sound.bad();n.focus();toast('Type your name first');return}
  pfKeep();
  if(add){try{PF.open(PF.add({ui:S.ui,country:S.country,name,coat,named:1,guest:false,kanaV1:1,pn:{},v3:1,v5:1,v6:1,v7:1,v8:1,v9:1,v12:1}))}catch(e){toast('This phone is out of space, so new progress is not being saved',5000)}return}
  S.name=name;S.coat=coat;S.named=1;S.guest=false;S.account=null;save();v.close();Sound.good();
  if(mode==='signup')return setupFresh();
  go(TAB||'home');toast(`${ic('check')} Your progress is saved in your profile`)}}
/* these replace the simulated Google, Facebook, Apple, phone and email sign-in, which saved nothing */
function signupSheet(mode='signup'){profileSheet(mode==='signup'?'signup':'upgrade')}
function loginSheet(){profilesScreen()}
function askAccount(reason='save'){profileSheet('upgrade',{save:'Nice work! Save your progress?',name:'Make your profile',profile:'Make this profile yours',post:'Join the community'}[reason])}

const PF_BIN='<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5"/></svg></span>';
/* who is learning? switch, add, delete, restore */
function profilesScreen(){save();const ix=PF.read(PF_IDX)||PF.idx,out=!!ix.out,list=ix.list.filter(p=>p.on||p.named);
 const d=screen(`<div class="obtop">${out?'<span></span>':`<button class="iconbtn" id="bk" aria-label="Back">${ic('back')}</button>`}<div class="grow"></div></div>
  <div class="obbody"><div class="catrow"><div class="catbox" id="pfs"></div><div class="bubble left grow">Who is learning today?</div></div>
   <div class="opt-list">${list.map(p=>`<div class="optrow pfrow ${p.id===PF.id&&!out?'on':''}"><button class="pfopen" data-pf="${esc(p.id)}">${av(p.coat,'happy',44)}<span class="grow"><span class="pfname ${p.name?'noi18n':''}">${esc(p.name||'Guest')}</span><span class="small muted b pfsub">${LANGS[p.lang]?flag(p.lang):''}<span>${+p.fish||0} fish</span></span></span></button>
     <button class="iconbtn" data-del="${esc(p.id)}" aria-label="Delete this profile">${PF_BIN}</button></div>`).join('')||'<p class="muted b">There is no profile on this phone yet.</p>'}</div></div>
  <div class="obfoot col" style="gap:10px"><button class="btn block" id="pfadd">Add a profile</button><button class="btn ghost block" id="pfimp">Restore from a backup file</button><input type="file" id="pffile" accept=".json,application/json" hidden></div>`,'ob');
 catIn($('#pfs',d),{state:'happy',wander:false});
 if($('#bk',d))$('#bk',d).onclick=()=>S.onboarded?go(TAB||'home'):welcome();
 $$('[data-pf]',d).forEach(b=>b.onclick=()=>{Sound.tap();PF.open(b.dataset.pf)});
 $$('[data-del]',d).forEach(b=>b.onclick=()=>{const p=list.find(x=>x.id===b.dataset.del);
  const v=sheet(`<h2 class="h2">Delete this profile?</h2><p class="b mt8 noi18n">${esc(p.name||'Guest')}</p><p class="small muted b mt8">Its progress is erased from this phone. You can't undo this.</p><div class="col mt16" style="gap:10px"><button class="btn block" id="no">Keep it</button><button class="btn ghost block" id="yes" style="color:var(--red)">Delete</button></div>`);
  $('#no',v).onclick=()=>v.close();$('#yes',v).onclick=()=>{const me=p.id===PF.id;if(me)PF.off=true;PF.drop(p.id);
   if(!me)return profilesScreen();
   PF.setIdx(i=>{i.out=i.list.some(x=>x.on||x.named);if(!i.list.length)i.list.push({id:PF.newId(),name:'',coat:'black',lang:'ja',fish:0,on:false});i.active=i.list[0].id;PF.write(PF_PRE+i.active,PF.read(PF_PRE+i.active)||{ui:S.ui,country:S.country})});PF.restart()}});
 $('#pfadd',d).onclick=()=>profileSheet('add');
 $('#pfimp',d).onclick=()=>$('#pffile',d).click();
 $('#pffile',d).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let s=null;try{s=pfCheck(JSON.parse(await f.text()))}catch(x){}
  if(!s){Sound.bad();return toast('This file is not a Polyneco backup',3000)}
  try{PF.open(PF.add(s))}catch(x){toast('This phone is out of space, so new progress is not being saved',5000)}}}
function pfLogout(){save();PF.setIdx(ix=>{ix.out=true});profilesScreen()}
/* a backup file comes from outside, so only plain data of the expected kind gets in */
function pfCheck(o){if(!o||o.app!=='polyneco'||!o.save||typeof o.save!=='object')return null;
 const clean=x=>typeof x==='string'?x.replace(/</g,'‹').replace(/"/g,'”').replace(/'/g,'’'):Array.isArray(x)?x.map(clean):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>k!=='__proto__').map(([k,v])=>[clean(k),clean(v)])):x;
 const s=clean(o.save),D=DEFAULT(),kind=x=>Array.isArray(x)?'array':x===null?'null':typeof x;
 for(const k in D)if(k!=='account'&&k in s&&kind(s[k])!==kind(D[k]))return null;
 if(!LANGS[s.lang]||!Array.isArray(s.langs)||!s.langs.every(l=>LANGS[l])||(s.ui&&!UI_LANGS.some(x=>x[0]===s.ui)))return null;
 if(!COATNAME[s.coat])s.coat='black';return s}
async function pfBackup(){save();const name='polyneco-'+(myName().replace(/[^\p{L}\p{N}]+/gu,'-')||'profile')+'-'+today()+'.json',body=JSON.stringify({app:'polyneco',v:1,save:S});
 const file=new File([body],name,{type:'application/json'});
 try{if(navigator.canShare&&navigator.canShare({files:[file]})&&matchMedia('(pointer:coarse)').matches){await navigator.share({files:[file]});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast(`${ic('check')} Backup file saved`)}
function pfReset(){const keep=S.guest?{ui:S.ui,country:S.country}:{ui:S.ui,country:S.country,name:S.name,coat:S.coat,coats:S.coats,named:1};
 PF.off=true;try{localStorage.removeItem(PF_PRE+PF.id+'-bak');PF.write(PF_PRE+PF.id,Object.assign(keep,{pn:{},kanaV1:1,v3:1,v5:1,v6:1,v7:1,v8:1,v9:1,v12:1}))}catch(e){}PF.restart()}
(function(){const st=document.createElement('style');st.textContent=`.pfcat{width:110px;height:100px;margin:0 auto}.pfcoats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.pfcoats button{display:grid;place-items:center;min-height:56px;border-radius:16px;background:var(--o50);border:3px solid transparent}.pfcoats button.on{border-color:var(--o600)}.pfrow{padding:6px 8px 6px 12px}.pfopen{display:flex;align-items:center;gap:12px;flex:1;min-width:0;min-height:56px;text-align:start;font-weight:800}.pfopen .grow{min-width:0}.pfname{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pfsub{display:flex;align-items:center;gap:6px;margin-top:2px}.pfsub .flag{width:20px;height:14px}`;document.head.appendChild(st)})();
