/* ===== Alpha 1: Cat Section. Settings › Change mode switches the first tab between Community and Neko's 3D room ===== */
/* the 3D room lives in cat/catroom.js (built from tools/catroom); this part is the app side: buttons, talking and pronunciation */
const PET_JS=new URL('cat/catroom.js',document.baseURI).href;
const petMode=()=>S.mode==='cat';
/* Alpha 1.2: one cute kitten meow for the whole app (the mascot everywhere and Neko's room share nekoMeow) */
try{Sound.meow=function(short=false){if(!S.sound)return;try{this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)();const c=this.ctx;if(c.state==='suspended')c.resume();nekoMeow(c,c.destination,short?'short':'normal',.9)}catch(e){}}}catch(e){}
TB.pet=svg('0 0 40 40',`<path d="M7 33c0-9 5-15 13-15s13 6 13 15Z" fill="currentColor" opacity=".55"/><path d="M8 19c0-7 4-11 12-11s12 4 12 11-5 8-12 8-12-1-12-8Z" fill="currentColor"/><path d="M9 14L8 4l8 5M31 14l1-10-8 5" fill="currentColor"/><circle cx="15.5" cy="18" r="1.8" fill="#fff"/><circle cx="24.5" cy="18" r="1.8" fill="#fff"/>`);
Object.assign(IC,{
 feather:(c='#fff')=>svg('0 0 40 40',`<path d="M31 5C19 6 10 15 9 27l4-1c1-8 7-15 15-18-7 5-11 11-13 19l3 1c3-9 9-15 15-18Z" fill="${c}"/><path d="M9 27l-3 8" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`),
 bowl:(c='#fff')=>svg('0 0 40 40',`<path d="M4 19h32c0 8-7 14-16 14S4 27 4 19Z" fill="${c}"/><path d="M11 17c1-4 4-6 7-6M17 16c2-3 5-4 8-3M24 16c1-2 4-3 6-2" stroke="${c}" stroke-width="3" stroke-linecap="round" fill="none"/>`),
 lips:(c='#fff')=>svg('0 0 40 40',`<path d="M5 20c4-6 9-8 15-5 6-3 11-1 15 5-4 7-9 10-15 10S9 27 5 20Z" fill="${c}"/><path d="M8 20h24" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".45"/>`),
 micw:()=>svg('0 0 40 40',`<rect x="14" y="4" width="12" height="21" rx="6" fill="#fff"/><path d="M8.5 19a11.5 11.5 0 0 0 23 0" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M20 31v5" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`),
 kbd:(c='#fff')=>svg('0 0 40 40',`<rect x="4" y="10" width="32" height="20" rx="5" fill="${c}"/><g fill="#fff" opacity=".85"><rect x="8" y="14" width="4" height="4" rx="1"/><rect x="14" y="14" width="4" height="4" rx="1"/><rect x="20" y="14" width="4" height="4" rx="1"/><rect x="26" y="14" width="4" height="4" rx="1"/><rect x="11" y="22" width="18" height="4" rx="1.5"/></g>`),
 turtle:()=>svg('0 0 40 40',`<ellipse cx="19" cy="22" rx="12" ry="8" fill="#34C77B"/><path d="M11 22h16M19 14v16" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="33" cy="20" r="4" fill="#34C77B"/><path d="M10 29l-2 4M28 29l2 4" stroke="#34C77B" stroke-width="3.5" stroke-linecap="round"/>`)
});
(function petCSS(){const st=document.createElement('style');st.textContent=`
.scr.main.pet #main{overflow:hidden;padding:0}
.petroom{position:absolute;inset:0;overflow:hidden;background:radial-gradient(120% 70% at 50% 12%,#FFF1E2 0%,#FFE2CC 42%,#F1DDFB 100%)}
.petroom.night{background:radial-gradient(120% 70% at 50% 12%,#4B4F93 0%,#2E3168 50%,#1E2048 100%)}
.petroom.evening{background:radial-gradient(120% 70% at 50% 12%,#FFE0C2 0%,#FFC3A5 45%,#E6B8F2 100%)}
.pr-stage{position:absolute;inset:0}
.pr-load{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:10px;font-weight:900;color:var(--o600)}
.pr-load .lc{width:120px;height:120px}
.pr-spark{position:absolute;width:6px;height:6px;border-radius:50%;background:#fff;opacity:.7;animation:prsp 4s ease-in-out infinite;pointer-events:none}
@keyframes prsp{0%,100%{transform:translateY(0) scale(.6);opacity:.2}50%{transform:translateY(-14px) scale(1);opacity:.9}}
.pr-top{position:absolute;left:20px;right:20px;top:14px;display:flex;align-items:center;gap:8px;z-index:3;pointer-events:none}
.pr-top>*{pointer-events:auto}
.pr-title{display:flex;align-items:center;gap:10px;height:48px;background:#fff;border-radius:22px;padding:6px 14px 6px 6px;box-shadow:var(--sh1)}
.pr-title .pav{width:36px;height:36px;border-radius:14px;background:var(--o50);display:grid;place-items:center;color:var(--o500)}
.pr-title .pav svg{width:26px;height:26px}
.pr-title b{display:block;font-size:16px;font-weight:800;line-height:1.1}
.pr-hearts{display:flex;gap:2px;margin-top:3px;height:12px}
.pr-hearts i{width:13px;height:12px;display:block;background:var(--line);clip-path:path('M6.5 11.5C3 9 0 6.8 0 3.8 0 1.6 1.6 0 3.5 0c1.3 0 2.4.7 3 1.7C7.1.7 8.2 0 9.5 0 11.4 0 13 1.6 13 3.8c0 3-3 5.2-6.5 7.7Z')}
.pr-hearts i.on{background:var(--pink)}
.pr-hearts i.pop{animation:jelly .6s cubic-bezier(.3,1.6,.5,1)}
.pr-top .langpill{height:44px}
.pr-top .langpill .flag{width:24px;height:17px}
.pr-bubbles{position:absolute;left:20px;right:20px;top:72px;display:flex;flex-direction:column;gap:14px;z-index:3;pointer-events:none}
.pr-bub{max-width:86%;animation:prin .5s cubic-bezier(.3,1.5,.5,1);pointer-events:auto}
.pr-bub.neko{align-self:flex-start}
.pr-bub.neko::before{content:'Neko';display:block;font-size:11px;font-weight:900;color:var(--o500);letter-spacing:.3px;margin-bottom:2px}
.pr-bub.me{align-self:flex-end;background:var(--o500);color:#fff}
.pr-bub.me::after{background:var(--o500);left:auto;right:28px}
.pr-bub.me.live{opacity:.8}
.pr-bub.out{animation:prout .25s ease forwards}
@keyframes prin{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
@keyframes prout{to{transform:scale(.9);opacity:0}}
.pr-dock{position:absolute;left:12px;right:12px;bottom:92px;z-index:3;display:flex;align-items:flex-end;gap:4px;background:#fff;border-radius:22px;box-shadow:var(--sh2);padding:10px 8px 8px}
.pr-act{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;font-weight:800;color:var(--ink2);width:52px;flex:none;transition:transform .15s}
.pr-act .bub{width:44px;height:44px;border-radius:15px;display:grid;place-items:center;background:var(--bg);transition:filter .15s}
.pr-act .bub .ico{width:26px;height:26px}
.pr-act:active{transform:scale(.97)}.pr-act:active .bub{filter:brightness(.95)}
.pr-act.on .bub{background:var(--o500)}.pr-act.on .bub svg path{fill:#fff;stroke:#fff}.pr-act.on{color:var(--o600)}
.pr-talk{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:8px;height:48px;margin:0 4px 13px;border-radius:12px;background:var(--o500);color:#fff;font-weight:800;font-size:15px;white-space:nowrap;touch-action:none;user-select:none;-webkit-user-select:none;position:relative;transition:transform .15s,background .15s}
.pr-talk .ico{width:24px;height:24px}
.pr-talk:active{transform:scale(.97);background:var(--o600)}
.pr-talk.live{background:#fff;color:var(--o600);box-shadow:inset 0 0 0 2px var(--o500)}
.pr-talk.live .ico svg path,.pr-talk.live .ico svg rect{fill:var(--o500);stroke:var(--o500)}
.pr-status{position:absolute;left:50%;bottom:192px;transform:translateX(-50%);z-index:4;display:flex;align-items:center;gap:10px;height:44px;padding:0 18px 0 14px;background:#fff;border-radius:999px;box-shadow:var(--sh2);font-weight:800;font-size:14px;color:var(--ink);white-space:nowrap;animation:prdrop .35s cubic-bezier(.3,1.5,.5,1)}
.pr-status[hidden]{display:none}
.pr-status canvas{width:56px;height:24px;display:block}
.pr-status .pr-dots{color:var(--o500);display:none;width:56px;justify-content:center}
.pr-status.think canvas{display:none}.pr-status.think .pr-dots{display:inline-flex}
@keyframes prring{from{transform:scale(.96);opacity:1}to{transform:scale(1.14,1.4);opacity:0}}
.pr-dots{display:inline-flex;gap:3px}.pr-dots i{width:5px;height:5px;border-radius:50%;background:currentColor;animation:prdot 1s infinite}.pr-dots i:nth-child(2){animation-delay:.15s}.pr-dots i:nth-child(3){animation-delay:.3s}
@keyframes prdot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
.pr-hint{position:absolute;left:50%;bottom:188px;transform:translateX(-50%);z-index:3;background:#fff;color:var(--ink);font-weight:800;font-size:13px;border-radius:999px;padding:9px 16px;white-space:nowrap;pointer-events:none;box-shadow:var(--sh2);animation:prdrop .45s cubic-bezier(.3,1.5,.5,1)}
@keyframes prdrop{from{transform:translate(-50%,20px);opacity:0}to{transform:translateX(-50%);opacity:1}}
.pr-panel{position:absolute;left:0;right:0;bottom:0;z-index:25;background:#fff;border-radius:30px 30px 0 0;box-shadow:var(--sh2);padding:20px 20px 28px;max-height:calc(100% - 150px);overflow-y:auto;animation:prup .45s cubic-bezier(.3,1.3,.5,1)}
.pr-panel::before{content:'';display:block;width:40px;height:5px;border-radius:9px;background:var(--line);margin:-8px auto 12px}
@keyframes prup{from{transform:translateY(100%)}to{transform:none}}
.pr-panel .x{position:absolute;right:16px;top:16px;width:44px;height:44px;border-radius:14px;background:#fff;border:1.5px solid var(--line);display:grid;place-items:center;font-weight:900;color:var(--ink2)}
.pr-tag{display:inline-flex;align-items:center;gap:6px;background:var(--o50);color:var(--o600);font-weight:900;font-size:11px;border-radius:999px;padding:4px 10px 4px 6px;letter-spacing:.3px}
.pr-tag .flag{width:20px;height:14px;border-radius:4px}
.pr-target{margin-top:14px;background:var(--cream);border:1.5px solid var(--line);border-radius:22px;padding:14px 16px}
.pr-words{display:flex;flex-wrap:wrap;gap:6px;font-size:21px;font-weight:900;line-height:1.3}
.pr-words.rtl{direction:rtl}
.pr-w{padding:2px 8px;border-radius:10px;background:#fff;transition:background .3s,color .3s}
.pr-w.ok{background:#E3F8EC;color:#1E9E5C;box-shadow:inset 0 0 0 2px var(--green)}
.pr-w.bad{background:#FFE4E6;color:#E0434B;cursor:pointer;text-decoration:underline dotted rgba(224,67,75,.6);text-underline-offset:5px}
.pr-w.bad::after{content:' ›';font-size:.75em}
.pr-rom{margin-top:6px;font-size:13px;font-weight:800;color:var(--ink2)}
.pr-mean{margin-top:4px;font-size:13px;font-weight:800;color:var(--mute)}
.pr-row{display:flex;gap:8px;margin-top:12px;align-items:center}
.pr-sbtn{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:12px;background:var(--o100);color:var(--o600);font-weight:800;font-size:14px;transition:transform .15s}
.pr-sbtn:active{transform:scale(.97);background:var(--o200)}
.pr-sbtn .ico{width:20px;height:20px}
.pr-sbtn.spk .ico svg path{fill:var(--o500);stroke:var(--o500)}
.pr-rec{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;margin-top:16px;border-radius:12px;font-weight:800;font-size:16px;color:#fff;background:var(--o500);transition:transform .15s}
.pr-rec:active{transform:scale(.97);background:var(--o600)}
.pr-rec .ico{width:26px;height:26px}
.pr-rec.rec{background:var(--o600);animation:prpulse 1s infinite}
@keyframes prpulse{50%{transform:scale(1.02)}}
.pr-heard{margin-top:12px;font-size:13px;font-weight:800;color:var(--ink2)}
.pr-heard b{color:var(--ink)}
.pr-score{display:flex;align-items:center;gap:10px;margin-top:12px}
.pr-score .ring{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:15px;color:#fff;flex:none}
.pr-score .stars{font-size:18px;letter-spacing:2px}
.pr-teach{margin-top:14px;border-radius:22px;padding:14px 16px;background:#FFF1F2}
.pr-teach .tw{font-size:26px;font-weight:900;color:var(--ink)}
.pr-syl{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.pr-syl span{background:#fff;border-radius:10px;padding:4px 10px;font-weight:900;font-size:16px;transition:transform .2s}
.pr-syl span.hot{background:var(--o500);color:#fff;transform:translateY(-2px) scale(1.06)}
.pr-tip{margin-top:8px;font-size:13px;font-weight:800;color:var(--ink2);line-height:1.4}
.pr-type{position:absolute;left:12px;right:12px;bottom:186px;z-index:4;display:flex;gap:8px;background:#fff;border-radius:22px;padding:6px;box-shadow:var(--sh2);animation:prdrop2 .45s cubic-bezier(.3,1.5,.5,1)}
@keyframes prdrop2{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}
.pr-type input{flex:1;border:0;outline:0;font-weight:800;font-size:15px;padding:0 10px;background:transparent;min-width:0}
.pr-bub .w{border-radius:6px;transition:background .12s,color .12s;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.pr-bub .w.on{background:var(--o100);color:var(--o600);box-shadow:0 0 0 2px var(--o100)}
.pr-bub .tr{display:block;margin-top:4px;font-size:12px;font-weight:800;opacity:.65}
.pr-chips{position:absolute;left:12px;right:12px;bottom:246px;z-index:4;display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;animation:prdrop2 .45s cubic-bezier(.3,1.5,.5,1)}
.pr-chip{background:#fff;color:var(--o600);font-weight:800;font-size:13px;border-radius:999px;padding:8px 12px;box-shadow:var(--sh1);border:1.5px solid var(--o100);transition:transform .15s}
.pr-chip:active{transform:scale(.97);background:var(--o50)}
.pr-sbtn.spd b{font-weight:900}
.pr-next{display:flex;gap:8px;margin-top:16px}
.pr-next .pr-rec{margin-top:0;flex:1}
.pr-rec.ghost{background:var(--o100);color:var(--o600)}
.pr-rec.ghost .ico svg path,.pr-rec.ghost .ico svg rect{fill:var(--o500);stroke:var(--o500)}
.modegrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.modecard{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 10px;border-radius:22px;background:#fff;border:1.5px solid var(--line);text-align:center;transition:transform .15s}
.modecard:active{transform:scale(.97)}
.modecard.on{background:var(--o50);border-color:transparent;box-shadow:0 0 0 3px var(--o400)}
.modecard .mart{width:64px;height:64px;border-radius:18px;display:grid;place-items:center;color:#fff;background:var(--teal)}
.modecard .mart svg{width:38px;height:38px}
.modecard.cat .mart{background:var(--o500)}
.modecard .new{font-size:10px;font-weight:900;color:#fff;background:var(--pink);border-radius:999px;padding:2px 8px}
`;document.head.appendChild(st)})();

/* Neko's mood: up to 5 hearts, filled by feeding, playing, petting, talking and practising; one fades every 3 hours */
function petJoy(add=0){const now=Date.now();if(typeof S.petJoy!=='number'){S.petJoy=3;S.petJoyT=now}
 const lost=Math.floor((now-(S.petJoyT||now))/(3*36e5));if(lost>0){S.petJoy=Math.max(0,S.petJoy-lost);S.petJoyT=now}
 if(add){S.petJoy=Math.min(5,S.petJoy+add);S.petJoyT=now;save()}return S.petJoy}
const petHearts=(pop=-1)=>Array.from({length:5},(_,i)=>`<i class="${i<petJoy()?'on':''} ${i===pop?'pop':''}"></i>`).join('');
function petJoyUp(n=1){const before=petJoy(),after=petJoy(n),h=$('#prjoy');if(h)h.innerHTML=petHearts(after>before?after-1:-1)}

/* which language you talk to Neko in: the app language, or the language you learn */
const PET_UI_CODE={en:'en-US',ja:'ja-JP',zh:'zh-CN',es:'es-ES',fr:'fr-FR',de:'de-DE',ar:'ar-SA'};
const PET_UI_NAME={en:'English',ja:'Japanese',zh:'Chinese',es:'Spanish',fr:'French',de:'German',ar:'Arabic'};
function petTalkLang(){const k=S.petTalk==='learn'?L():uiL();return {k,code:LANGS[k]?LANGS[k].code:PET_UI_CODE[k]||'en-US',name:LANGS[k]?LANGS[k].name:PET_UI_NAME[k]||'English'}}
const petFlag=k=>LANGS[k]?flag(k):(typeof cflag==='function'?cflag(k):'');

let PET=null;
function petView(){const sk=(()=>{const h=new Date().getHours();return h>=20||h<6?'night':h>=17||h<7?'evening':'day'})();const tl=petTalkLang();
 return `<div class="petroom ${sk}" id="petroom">
  ${Array.from({length:10},(_,i)=>`<i class="pr-spark" style="left:${(i*37+11)%96}%;top:${(i*53+7)%70}%;animation-delay:${i*.4}s"></i>`).join('')}
  <div class="pr-stage" id="prstage"><div class="pr-load"><div class="lc" id="prlc"></div><span>Neko is tidying the room…</span></div></div>
  <div class="pr-top"><div class="pr-title"><span class="pav">${TB.pet}</span><div><b>Neko's room</b><div class="pr-hearts" id="prjoy" aria-label="Neko's mood">${petHearts()}</div></div></div>
   <span class="grow"></span>
   <button class="langpill" id="prlang" aria-label="Language you talk in">${petFlag(tl.k)}<span class="noi18n small">${esc(tl.name)}</span></button>
   <button class="iconbtn" id="prhelp" aria-label="What can I do here?"><b style="font-size:19px;color:var(--o500)">?</b></button></div>
  <div class="pr-bubbles" id="prbub" aria-live="polite"></div>
  <div class="pr-status" id="prstat" hidden aria-live="polite"><canvas id="prwave"></canvas><span class="pr-dots"><i></i><i></i><i></i></span><span id="prstatl"></span></div>
  <div class="pr-dock">
   <button class="pr-act" id="prfeed" style="--bg:#FFF4EA"><span class="bub">${ic('bowl','#F07A1F')}</span><span>Food</span></button>
   <button class="pr-act" id="prplay" style="--bg:#E6F4FF"><span class="bub">${ic('feather','#3BA8F5')}</span><span>Play</span></button>
   <button class="pr-talk" id="prtalk" aria-label="Tap to talk to Neko"><span id="prtalki">${ic('micw')}</span><span id="prtalkl">Tap to talk</span></button>
   <button class="pr-act" id="prsay" style="--bg:#F1ECFF"><span class="bub">${ic('lips','#9B7BF7')}</span><span>Speak</span></button>
   <button class="pr-act" id="prtype" style="--bg:#E3F8EC"><span class="bub">${ic('kbd','#34C77B')}</span><span>Type</span></button>
  </div></div>`}

function bindPet(d){
 const stage=$('#prstage',d),room0=$('#petroom',d);
 PET={room:null,chat:PET&&PET.chat||[],d,busy:false};
 try{catIn($('#prlc',d),{state:'playful',wander:false})}catch(e){}
 const coat=(()=>{try{const k=NEKO_COATS[nkCoat()];return k?{c:k.c,t:k.t,k:k.k,b:k.b,wh:k.wh,p:k.p}:null}catch(e){return null}})();
 const onEvent=(t,x)=>petOnEvent(t,x);
 (window.__petMod||(window.__petMod=import(PET_JS))).then(mod=>{
  if(!d.isConnected)return;
  stage.innerHTML='';
  try{PET.room=mod.mountCatRoom(stage,{coat,sound:S.sound!==false,onEvent,pad:{top:.13,bottom:.25},zoom:.95})}
  catch(e){console.warn(e);petNoGL(stage);return}
  if(!S.petHello){S.petHello=1;save();setTimeout(()=>petHint('Tap Neko, the sofa, the books, the radio or the wool basket!',4200),900);setTimeout(()=>{const p=petPair('hello');petSay(p.text,{voice:false,tr:p.tr});PET.room&&PET.room.react('wave')},1800)}
 }).catch(e=>{console.warn(e);window.__petMod=null;petNoGL(stage)});
 $('#prfeed',d).onclick=()=>{Sound.tap();if(!PET.room)return;PET.room.feed();petJoyUp(1)};
 $('#prplay',d).onclick=()=>{Sound.tap();if(!PET.room)return;PET.room.setPlay();const on=PET.room.playing;$('#prplay',d).classList.toggle('on',on);if(on)petHint('Move your finger to wave the feather',2600)};
 $('#prsay',d).onclick=()=>{Sound.tap();pronPanel()};
 $('#prtype',d).onclick=()=>{Sound.tap();petTypeBox()};
 $('#prhelp',d).onclick=()=>{Sound.tap();petHelp()};
 $('#prlang',d).onclick=()=>{Sound.tap();S.petTalk=S.petTalk==='learn'?'ui':'learn';if(uiL()===L())S.petTalk='ui';save();const tl=petTalkLang();$('#prlang',d).innerHTML=`${petFlag(tl.k)}<span class="noi18n small">${esc(tl.name)}</span>`;toast(`${petFlag(tl.k)} Talk to Neko in ${esc(tl.name)}`)};
 petBindTalk($('#prtalk',d));
 // stop listening and speaking when you leave the room
 const iv=setInterval(()=>{if(!d.isConnected){clearInterval(iv);petStopAll()}},500);
}
function petNoGL(stage){stage.innerHTML=`<div class="pr-load"><div class="lc" id="prlc2"></div><span>Neko's 3D room needs WebGL.</span><span class="small muted b" style="max-width:260px;text-align:center">Try another browser, or turn on hardware acceleration.</span></div>`;try{catIn($('#prlc2',stage),{state:'confused',wander:false})}catch(e){}}
function petStopAll(){try{PET&&PET.live&&petLiveStop(true)}catch(e){}try{PET&&PET.rec&&PET.rec.abort()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(PET)PET.room=null}
function petHint(text,ms=2600){const r=$('#petroom');if(!r)return;$$('.pr-hint',r).forEach(x=>x.remove());const h=document.createElement('div');h.className='pr-hint';h.textContent=text;r.appendChild(h);setTimeout(()=>h.remove(),ms)}
function petHelp(){const v=sheet(`<h2 class="h2">Neko's room</h2><div class="col mt12 small b" style="line-height:1.5">
 <div>🐾 <b>Tap Neko</b> to hear a meow. Rub Neko to pet.</div>
 <div>🛋️ <b>Tap the sofa, table or books.</b> Neko jumps there, step by step.</div>
 <div>📻 <b>Tap the radio</b> for music. 🧶 <b>Tap the wool basket</b> to roll a ball.</div>
 <div>🪟 Tap the window to change day and night. Neko's eyes follow your finger.</div>
 <div>🎙️ <b>Tap to talk</b>: chat with Neko. Pause for a second and Neko answers. Tap again to stop. 👄 <b>Speak</b>: practise saying sentences.</div></div>
 <button class="btn block mt16" id="ok">Got it</button>`);$('#ok',v).onclick=()=>v.close()}

/* events from the 3D room */
function petOnEvent(t,x){
 if(t==='fed'){petJoyUp(1);setTimeout(()=>{const p=petPair('fed');petSay(p.text,{voice:false,tr:p.tr})},300)}
 else if(t==='pet'){petJoyUp(1)}
 else if(t==='caught'){if(Math.random()<.4)petJoyUp(1)}
 else if(t==='radio'&&x){const p=petPair('music');petSay(p.text,{voice:false,tr:p.tr})}
 else if(t==='clock'){const d=x||new Date();petSay(`It's ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}. ${d.getHours()>=22||d.getHours()<6?'Time for a cat nap?':'Time to learn something new!'}`,{voice:false})}
 else if(t==='sky'){petSay(x==='night'?'Good night, stars!':x==='evening'?'What a pretty sunset.':'Good morning, sunshine!',{voice:false})}
}
const PET_LINES={
 greet:{en:"Hi! How are you?",ja:'やあ！元気？',zh:'你好！你好吗？',es:'¡Hola! ¿Qué tal?',fr:'Coucou ! Ça va ?',de:'Hallo! Wie geht’s?',ar:'أهلًا! كيف حالك؟'},
 hello:{en:"Hi! I'm Neko. Tap the talk button and say anything!",ja:'やあ！ネコだよ。話すボタンをタップして、なんでも話してね！',zh:'嗨！我是 Neko。点一下说话按钮，跟我说什么都行！',es:'¡Hola! Soy Neko. ¡Toca el botón de hablar y dime lo que quieras!',fr:'Coucou ! Je suis Neko. Touche le bouton et dis-moi tout !',de:'Hallo! Ich bin Neko. Tippe auf die Sprechtaste und erzähl mir alles!',ar:'مرحبًا! أنا نيكو. اضغط زر التحدث وقل أي شيء!'},
 fed:{en:'Yum! Thank you, that was delicious!',ja:'おいしい！ありがとう！',zh:'好吃！谢谢你！',es:'¡Qué rico! ¡Gracias!',fr:'Miam ! Merci, c’était délicieux !',de:'Lecker! Danke schön!',ar:'لذيذ! شكرًا لك!'},
 music:{en:'Ooh, I love this song!',ja:'この曲、大好き！',zh:'哇，我喜欢这首歌！',es:'¡Me encanta esta canción!',fr:'J’adore cette chanson !',de:'Ich liebe dieses Lied!',ar:'أحب هذه الأغنية!'},
 deaf:{en:"Mew? I didn't catch that. Can you say it again?",ja:'にゃ？よく聞こえなかった。もう一回言ってくれる？',zh:'喵？我没听清，可以再说一次吗？',es:'¿Miau? No te oí bien. ¿Me lo repites?',fr:'Miaou ? Je n’ai pas bien entendu. Tu peux répéter ?',de:'Miau? Das habe ich nicht verstanden. Sagst du es nochmal?',ar:'مياو؟ لم أسمع جيدًا. هل تعيدها؟'},
 nomic:{en:"I can't hear you. Please allow the microphone.",ja:'聞こえないよ。マイクを許可してね。',zh:'我听不到你。请允许使用麦克风。',es:'No te oigo. Permite el micrófono, por favor.',fr:'Je ne t’entends pas. Autorise le micro, s’il te plaît.',de:'Ich höre dich nicht. Bitte erlaube das Mikrofon.',ar:'لا أسمعك. اسمح باستخدام الميكروفون من فضلك.'},
 how:{en:"Purr-fect! And you?",ja:'元気だよ！きみは？',zh:'很好！你呢？',es:'¡Genial! ¿Y tú?',fr:'Super bien ! Et toi ?',de:'Super! Und dir?',ar:'بخير! وأنت؟'},
 name:{en:"I'm Neko, your study cat!",ja:'ネコだよ。きみの勉強ネコ！',zh:'我是 Neko，你的学习小猫！',es:'¡Soy Neko, tu gato de estudio!',fr:'Je suis Neko, ton chat d’étude !',de:'Ich bin Neko, deine Lernkatze!',ar:'أنا نيكو، قطتك للدراسة!'},
 thanks:{en:"You're welcome! Pay me in head pats.",ja:'どういたしまして！お礼はなでなででいいよ。',zh:'不客气！用摸摸头来付钱吧。',es:'¡De nada! Me pagas con caricias.',fr:'De rien ! Tu me paies en caresses.',de:'Gern geschehen! Bezahl mich mit Streicheleinheiten.',ar:'عفوًا! ادفع لي بالتربيت على رأسي.'},
 bye:{en:'Bye bye! Come back soon, I will save you a spot on the sofa.',ja:'またね！ソファに席をとっておくね。',zh:'拜拜！快点回来，我给你在沙发上留个位置。',es:'¡Adiós! Vuelve pronto, te guardo un sitio en el sofá.',fr:'Au revoir ! Reviens vite, je te garde une place sur le canapé.',de:'Tschüss! Komm bald wieder, ich halte dir einen Platz auf dem Sofa frei.',ar:'إلى اللقاء! عد قريبًا، سأحجز لك مكانًا على الأريكة.'},
 joke:{en:'Why did the cat sit on the computer? To keep an eye on the mouse!',ja:'ネコがパソコンの上に座ったのはなぜ？マウスを見張るためだよ！',zh:'猫为什么坐在电脑上？为了盯住老鼠（鼠标）！',es:'¿Por qué el gato se sentó en el ordenador? ¡Para vigilar al ratón!',fr:'Pourquoi le chat s’assoit sur l’ordinateur ? Pour surveiller la souris !',de:'Warum sitzt die Katze auf dem Computer? Um die Maus zu bewachen!',ar:'لماذا جلس القط على الحاسوب؟ ليراقب الفأرة!'},
 joke2:{en:'What do you call a pile of kittens? A meow-ntain!',ja:'子ネコがたくさん集まると何になる？ニャー山だよ！',zh:'一堆小猫叫什么？喵山！',es:'¿Cómo se llama una montaña de gatitos? ¡Una miau-ntaña!',fr:'Comment appelle-t-on une pile de chatons ? Une miaou-ntagne !',de:'Wie nennt man einen Haufen Kätzchen? Einen Miau-Berg!',ar:'ماذا تسمي كومة من القطط الصغيرة؟ جبل المواء!'},
 help:{en:'I can chat, tell jokes, answer questions and help you practise. Try asking me how to say a word!',ja:'おしゃべり、ジョーク、質問の答え、練習のお手伝いができるよ。言葉の言い方を聞いてみて！',zh:'我会聊天、讲笑话、回答问题，还能陪你练习。问问我某个词怎么说吧！',es:'Puedo charlar, contar chistes, responder preguntas y ayudarte a practicar. ¡Pregúntame cómo se dice una palabra!',fr:'Je peux discuter, raconter des blagues, répondre à tes questions et t’aider à t’entraîner. Demande-moi comment dire un mot !',de:'Ich kann plaudern, Witze erzählen, Fragen beantworten und mit dir üben. Frag mich, wie man ein Wort sagt!',ar:'أستطيع الدردشة وإلقاء النكات والإجابة عن الأسئلة ومساعدتك على التدرب. اسألني كيف تقول كلمة!'},
 feel:{en:"Oh no. Come here, I'll sit on your lap until you feel better.",ja:'あらら。こっちにおいで、元気になるまでひざの上にいてあげる。',zh:'哎呀。过来，我坐在你腿上陪你，直到你好起来。',es:'Oh, no. Ven aquí, me siento en tu regazo hasta que te sientas mejor.',fr:'Oh non. Viens là, je reste sur tes genoux jusqu’à ce que ça aille mieux.',de:'Oh nein. Komm her, ich setze mich auf deinen Schoß, bis es dir besser geht.',ar:'يا للأسف. تعال، سأجلس في حضنك حتى تشعر بتحسن.'},
 love:{en:'Aww, I like you too! You are my favourite human.',ja:'わあ、ぼくもきみが大好き！いちばん好きな人間だよ。',zh:'哇，我也喜欢你！你是我最喜欢的人类。',es:'¡Ay, yo también te quiero! Eres mi humano favorito.',fr:'Oh, moi aussi je t’aime bien ! Tu es mon humain préféré.',de:'Oh, ich mag dich auch! Du bist mein Lieblingsmensch.',ar:'أوه، وأنا أحبك أيضًا! أنت إنساني المفضل.'},
 hungry:{en:'Did someone say food? Tap the bowl and I will show you my best eating.',ja:'ごはんって言った？ボウルをタップしてね、上手に食べるところ見せるよ。',zh:'有人说吃的吗？点一下碗，我表演吃饭给你看。',es:'¿Alguien dijo comida? Toca el plato y te enseño cómo como.',fr:'Quelqu’un a dit manger ? Touche le bol et je te montre comment je mange.',de:'Hat jemand Essen gesagt? Tippe auf die Schüssel und ich zeige dir, wie ich esse.',ar:'هل قال أحدهم طعام؟ اضغط على الوعاء وسأريك كيف آكل.'},
 offline:{en:"My cat brain can't reach the internet right now, so I can only answer simple things. Try: hello, tell me a joke, or what time is it.",ja:'いまネコのあたまがインターネットにつながらないから、かんたんなことしか答えられないよ。「こんにちは」や「ジョークを言って」や「何時？」って聞いてみて。',zh:'我的猫脑袋现在连不上网，只能回答简单的问题。试试说：你好、讲个笑话、或者现在几点。',es:'Mi cerebro de gato no llega a internet ahora mismo, así que solo puedo responder cosas sencillas. Prueba: hola, cuéntame un chiste o qué hora es.',fr:'Mon cerveau de chat n’arrive pas à joindre internet, alors je ne peux répondre qu’à des choses simples. Essaie : bonjour, raconte une blague ou quelle heure est-il.',de:'Mein Katzenhirn erreicht gerade das Internet nicht, also kann ich nur Einfaches beantworten. Probier: Hallo, erzähl einen Witz oder wie spät ist es.',ar:'عقلي القططي لا يصل إلى الإنترنت الآن، لذلك أجيب فقط عن أشياء بسيطة. جرّب: مرحبًا، أو احكِ نكتة، أو كم الساعة.'},
 unsure:{en:"Hmm, that one is too tricky for my whiskers without the internet. Ask me again in a moment?",ja:'うーん、インターネットなしだと、ぼくのひげには難しすぎるな。少ししたらもう一回聞いてくれる？',zh:'嗯，没有网络的话，这个问题对我的胡子来说太难了。过一会儿再问我好吗？',es:'Mmm, eso es demasiado difícil para mis bigotes sin internet. ¿Me lo preguntas otra vez en un momento?',fr:'Hum, c’est trop difficile pour mes moustaches sans internet. Tu me redemandes dans un instant ?',de:'Hm, das ist ohne Internet zu knifflig für meine Schnurrhaare. Fragst du mich gleich nochmal?',ar:'همم، هذا صعب جدًا على شواربي بدون إنترنت. هل تسألني مرة أخرى بعد قليل؟'}
};
// Neko shows and says everything in the language you are learning, with your app language underneath
const petLearn=()=>{const k=L();return {k,code:LANGS[k]?LANGS[k].code:PET_UI_CODE[k]||'en-US',name:LANGS[k]?LANGS[k].name:PET_UI_NAME[k]||'English'}};
function petLine(k,lg){lg=lg||L();const t=PET_LINES[k]||PET_LINES.unsure;return t[lg]||t.en}
const petPair=k=>{const a=petLine(k,L()),b=petLine(k,uiL());return {text:a,tr:a===b?'':b}};
// clean text for bubbles and speech: no emoji, no markdown
const petClean=t=>String(t||'').replace(/[\p{Extended_Pictographic}\u{1F000}-\u{1FAFF}☀-➿️‍]/gu,'').replace(/[*_#`~]+/g,'').replace(/\s{2,}/g,' ').trim();

/* speech bubbles, typed out, and Neko's voice (mouth moves while speaking) */
function petBubble(who,text,{live=false,id,tr}={}){const box=$('#prbub');if(!box)return null;
 let b=id&&$('#'+id,box);if(!b){b=document.createElement('div');b.className=`bubble pr-bub ${who} noi18n`;if(id)b.id=id;box.appendChild(b)}
 b.classList.toggle('live',live);b.textContent=text;if(tr){const s=document.createElement('span');s.className='tr';s.textContent=tr;b.appendChild(s)}
 const all=$$('.pr-bub:not(.out)',box);while(all.length>3){const o=all.shift();o.classList.add('out');setTimeout(()=>o.remove(),300)}
 clearTimeout(b._h);if(!live)b._h=setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),300)},who==='neko'?Math.max(7000,(text.length+(tr||'').length)*90):7000);
 return b}
/* petSay(text,{voice,code,tr}): show the bubble (typed out) and speak it; resolves when Neko stops talking */
/* petSay(text,{voice,code,tr}): show Neko's words (they stay until she finishes talking, the word she is saying lights up)
   and speak them; resolves when Neko stops talking */
function petWords(b,text,code){b.textContent='';const lg=(code||'en').slice(0,2);let segs=[];
 try{if(window.Intl&&Intl.Segmenter){let i=0;for(const sg of new Intl.Segmenter(lg,{granularity:'word'}).segment(text)){segs.push({t:sg.segment,i:sg.index,w:sg.isWordLike})}}}catch(e){segs=[]}
 if(!segs.length){let i=0;for(const t of text.split(/(\s+)/)){if(t)segs.push({t,i,w:/\S/.test(t)});i+=t.length}}
 const spans=segs.map(sg=>{const sp=document.createElement('span');sp.textContent=sg.t;if(sg.w){sp.className='w';sp.dataset.i=sg.i}b.appendChild(sp);return {sp,i:sg.i,w:sg.w}}).filter(x=>x.w);
 let cur=-1;return pos=>{let k=-1;for(let j=0;j<spans.length;j++)if(spans[j].i<=pos)k=j;if(pos>=text.length)k=-1;if(k===cur)return;cur=k;spans.forEach((x,j)=>{x.sp.classList.toggle('on',j===k);x.sp.classList.toggle('said',k>=0&&j<k)})}}
function petSay(text,{voice=true,code,tr=''}={}){text=petClean(text);tr=petClean(tr);if(!text)return Promise.resolve();code=code||petLearn().code;
 const b=petBubble('neko','',{live:voice});if(!b)return Promise.resolve();
 const hl=petWords(b,text,code);if(tr){const s=document.createElement('span');s.className='tr';s.textContent=tr;b.appendChild(s)}
 if(!voice){if(PET&&PET.room)PET.room.meow('short');return Promise.resolve()}
 return petVoice(text,code,hl).then(()=>{hl(text.length);b.classList.remove('live');clearTimeout(b._h);b._h=setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),300)},4500)})}

/* Neko's voice: a cute, soft young voice from the AI server (same voice in every language);
   the browser's own voice (higher, lighter) when the server voice is not available */
const PET_VC=new Map();let PET_TTS_OFF=0,PET_AUD=null;
function petPcmWav(b64,rate=24000){const bin=atob(b64),n=bin.length,buf=new ArrayBuffer(44+n),v=new DataView(buf),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n,true);
 const u8=new Uint8Array(buf,44);for(let i=0;i<n;i++)u8[i]=bin.charCodeAt(i);return URL.createObjectURL(new Blob([buf],{type:'audio/wav'}))}
async function petServerVoice(text){if(!AI11_URL||Date.now()<PET_TTS_OFF)return null;const can=await petCan();if(!can.tts)return null;
 if(PET_VC.has(text))return PET_VC.get(text);
 const ac=new AbortController(),to=setTimeout(()=>ac.abort(),9000);
 try{const r=await fetch(AI11_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:'tts',text:text.slice(0,600)}),signal:ac.signal});clearTimeout(to);
  if(!r.ok){PET_TTS_OFF=Date.now()+(r.status===429?15:3)*60e3;return null}
  const j=await r.json();if(!j.audio)return null;const m=/rate=(\d+)/.exec(j.mime||'');const url=/wav|mpeg|mp3|ogg/.test(j.mime||'')?`data:${j.mime};base64,${j.audio}`:petPcmWav(j.audio,m?+m[1]:24000);
  if(PET_VC.size>40){const k=PET_VC.keys().next().value;PET_VC.delete(k)}PET_VC.set(text,url);return url}
 catch(e){clearTimeout(to);PET_TTS_OFF=Date.now()+60e3;return null}}
function petPickVoice(code){const vs=speechSynthesis.getVoices(),lc=code.toLowerCase(),lg=lc.slice(0,2);
 const mine=vs.filter(x=>x.lang&&x.lang.toLowerCase().replace('_','-').startsWith(lg));if(!mine.length)return null;
 const cute=/child|kid|girl|junior|female|woman|samantha|karen|moira|tessa|kyoko|o-ren|nanami|haruka|ayumi|mei-?jia|ting-?ting|xiaoxiao|monica|paulina|lupe|helena|amelie|aurelie|denise|anna|katja|petra|marlene|laila|salma|zariyah|zira|aria|jenny|ana|sara|google/i;
 return mine.find(x=>x.lang.toLowerCase().replace('_','-')===lc&&cute.test(x.name))||mine.find(x=>cute.test(x.name))||mine.find(x=>x.lang.toLowerCase().replace('_','-')===lc)||mine[0]}
function petVoice(text,code,hl){const room=PET&&PET.room;const clean=petClean(text),n=clean.length;hl=hl||(()=>{});
 // follow along by time when the voice gives no word events
 const byTime=(getT,getD)=>{let raf=0;const tick=()=>{const d=getD();if(d>0)hl(Math.floor(Math.min(.999,getT()/d)*n));raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(raf)};
 const fake=()=>new Promise(res=>{const dur=Math.min(9000,800+n*55)/1000,t0=performance.now();room&&room.setTalking(true);const stop=byTime(()=>(performance.now()-t0)/1000,()=>dur);setTimeout(()=>{stop();room&&room.setTalking(false);res()},dur*1000)});
 if(S.sound===false)return fake();
 try{speechSynthesis.cancel()}catch(e){}if(PET_AUD){try{PET_AUD.pause()}catch(e){}}
 const browser=()=>new Promise(res=>{if(!('speechSynthesis' in window)){fake().then(res);return}
  try{const u=new SpeechSynthesisUtterance(clean);u.lang=code;u.pitch=1.32;u.rate=code.startsWith('ja')?1.0:0.98;const v=petPickVoice(code);if(v)u.voice=v;
   let started=false,done=false,gotB=false,stop=()=>{};const fin=()=>{if(done)return;done=true;stop();room&&room.setTalking(false);res()};
   const est=n*(/^(ja|zh)/.test(code)?.16:.065)+.4;
   u.onstart=()=>{started=true;room&&room.setTalking(true);const t0=performance.now();setTimeout(()=>{if(!gotB&&!done)stop=byTime(()=>(performance.now()-t0)/1000,()=>est)},500)};
   u.onboundary=e=>{if(typeof e.charIndex==='number'){gotB=true;stop();hl(e.charIndex)}};
   u.onend=u.onerror=fin;
   speechSynthesis.speak(u);setTimeout(()=>{if(!started){fake().then(fin)}},1200);setTimeout(fin,25000)}catch(e){fake().then(res)}});
 return petServerVoice(clean).then(url=>{if(!url)return browser();
  return new Promise(res=>{const a=PET_AUD=PET_AUD||new Audio();let done=false,stop=()=>{};const fin=()=>{if(done)return;done=true;stop();room&&room.setTalking(false);res()};
   a.onended=fin;a.onerror=()=>{if(!done){done=true;stop();room&&room.setTalking(false);browser().then(res)}};a.src=url;a.playbackRate=1;
   a.onplaying=()=>{stop();stop=byTime(()=>a.currentTime,()=>a.duration||0)};
   const p=a.play();room&&room.setTalking(true);if(p&&p.catch)p.catch(()=>{if(!done){done=true;stop();room&&room.setTalking(false);browser().then(res)}})})})}
// iOS and some Android browsers only let a page speak after a tap: warm both voices up inside the tap
function petUnlockVoice(){try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}
 try{PET_AUD=PET_AUD||new Audio();PET_AUD.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';const p=PET_AUD.play();p&&p.catch&&p.catch(()=>{})}catch(e){}}

/* the microphone: browser speech-to-text where it exists; a short recording for the AI server otherwise */
const PET_SR=typeof window!=='undefined'&&(window.SpeechRecognition||window.webkitSpeechRecognition);
const PET_MOBILE=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||'');
function petListen(lang,onInterim,{continuous=true,onSound}={}){if(!PET_SR)return null;let r;try{r=new PET_SR()}catch(e){return null}
 r.lang=lang;r.interimResults=true;r.continuous=continuous;r.maxAlternatives=5;
 const fin=[],alts=[];let interim='',err='',done,ended=false;const p=new Promise(res=>done=res);
 r.onresult=e=>{interim='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){fin.push(x[0].transcript);alts.push([...x].map(a=>a.transcript))}else interim+=x[0].transcript}onSound&&onSound(1);onInterim&&onInterim((fin.join(' ')+' '+interim).trim())};
 r.onsoundstart=r.onspeechstart=()=>onSound&&onSound(.7);r.onaudiostart=()=>onSound&&onSound(.25);
 r.onerror=e=>{err=e.error||'error'};r.onend=()=>{ended=true;done({text:(fin.join(' ')+' '+interim).trim(),alts,err})};
 try{r.start()}catch(e){return null}
 return {done:p,get ended(){return ended},stop(){try{r.stop()}catch(e){}setTimeout(()=>done({text:(fin.join(' ')+' '+interim).trim(),alts,err:err||'timeout'}),2500);return p},abort(){try{r.abort()}catch(e){}}}}
async function petRecorder(){if(!navigator.mediaDevices||!window.MediaRecorder)return null;
 const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st);const ch=[];mr.ondataavailable=e=>e.data&&e.data.size&&ch.push(e.data);mr.start();
 return {stream:st,stop:()=>new Promise(res=>{mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());const blob=new Blob(ch,{type:mr.mimeType||'audio/webm'});const fr=new FileReader();fr.onload=()=>res({data:String(fr.result).split(',')[1]||'',mime:(blob.type||'audio/webm').split(';')[0]});fr.onerror=()=>res(null);fr.readAsDataURL(blob)};try{mr.stop()}catch(e){res(null)}}),abort(){try{mr.stop()}catch(e){}st.getTracks().forEach(t=>t.stop())}}}
/* what the AI server can do (Alpha 1.2 server: voice clips in, Neko's voice out), asked once */
let PET_CAN=null;
function petCan(){if(PET_CAN)return PET_CAN;if(!AI11_URL)return(PET_CAN=Promise.resolve({audio:false,tts:false,ai:!!AI11.fn}));
 return(PET_CAN=fetch(AI11_URL,{method:'GET'}).then(r=>r.json()).then(j=>({audio:!!(j&&j.audio&&j.key),tts:!!(j&&j.tts&&j.key),ai:!!(j&&j.key)})).catch(()=>{PET_CAN=null;return {audio:false,tts:false,ai:false}}))}
async function petAI(prompt,{kind='cat',audio=null}={}){
 if(!audio&&AI11.fn&&!AI11.off){const r=await AI11.fn(prompt,{modelTier:'quick',cache:false});return r.text}
 if(!AI11_URL)throw new Error('no AI');
 const body=JSON.stringify(audio?{prompt,kind,audio}:{prompt,kind});let r;
 for(let i=0;i<2;i++){try{r=await fetch(AI11_URL,{method:'POST',headers:{'content-type':'application/json'},body});if(r.ok||r.status<500)break}catch(e){if(i)throw e}await new Promise(z=>setTimeout(z,700))}
 if(!r||!r.ok){console.warn('Neko AI',r&&r.status);throw new Error('proxy '+(r&&r.status))}return (await r.json()).text}
function petJSON(t){t=String(t||'');const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<=a)return null;try{return JSON.parse(t.slice(a,b+1))}catch(e){return null}}

/* the talk button's waveform: real mic levels on computers, speech events on phones (phones share one mic with speech-to-text) */
const PET_WAVE={raf:0,lv:0,target:0,an:null,ctx:null,st:null,bars:Array(22).fill(0)};
function petWave(on,{stream,talk}={}){const W=PET_WAVE,cv=$('#prwave');cancelAnimationFrame(W.raf);
 if(W.st){try{W.st.getTracks().forEach(t=>t.stop())}catch(e){}W.st=null}if(W.ctx){try{W.ctx.close()}catch(e){}W.ctx=null;W.an=null}
 if(!on||!cv)return;
 const useMic=async s=>{try{const AC=window.AudioContext||window.webkitAudioContext;W.ctx=new AC();W.an=W.ctx.createAnalyser();W.an.fftSize=256;W.ctx.createMediaStreamSource(s).connect(W.an)}catch(e){W.an=null}};
 if(talk){W.talk=1}else W.talk=0;
 if(stream)useMic(stream);
 else if(talk){}
 else if(!PET_MOBILE&&navigator.mediaDevices){navigator.mediaDevices.getUserMedia({audio:true}).then(s=>{if(!PET.live||!PET.live.on){s.getTracks().forEach(t=>t.stop());return}W.st=s;useMic(s)}).catch(()=>{})}
 const g=cv.getContext('2d'),buf=new Uint8Array(128);
 const draw=()=>{W.raf=requestAnimationFrame(draw);const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(r.width*dpr)){cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr)}
  let level;if(W.an){W.an.getByteTimeDomainData(buf);let s=0;for(const x of buf){const d=(x-128)/128;s+=d*d}level=Math.min(1,Math.sqrt(s/buf.length)*5)}
  else if(W.talk){level=.35+.3*Math.abs(Math.sin(performance.now()/90))}else{W.target*=.94;level=W.target}
  W.lv+=(level-W.lv)*.35;const t=performance.now()/1000,n=9,bw=cv.width/(n*1.7),cx=cv.width/2;
  g.clearRect(0,0,cv.width,cv.height);g.fillStyle='#F07A1F';
  for(let i=0;i<n;i++){const k=Math.abs(i-(n-1)/2)/((n-1)/2),idle=.08+.05*Math.sin(t*4+i*.9),v=idle+W.lv*(1-k*.6)*(.55+.45*Math.sin(t*11+i*1.7));
   W.bars[i]+=(v-W.bars[i])*.4;const h=Math.max(cv.height*.08,Math.min(cv.height*.86,W.bars[i]*cv.height));const x=i*bw*1.7+bw*.35;g.beginPath();g.roundRect?g.roundRect(x,(cv.height-h)/2,bw,h,bw/2):g.rect(x,(cv.height-h)/2,bw,h);g.fill()}};
 draw()}
const petPulse=v=>{PET_WAVE.target=Math.max(PET_WAVE.target,v)};

/* live conversation: tap once, talk, pause for a second and Neko answers, then listens again. Tap again to stop. */
/* the talk button only says Talk / Stop; what is happening shows in a small pill above it (waveform, dots, or Neko talking) */
const PET_STOPI=`<span class="ico">${svg('0 0 40 40','<rect x="11" y="11" width="18" height="18" rx="4" fill="#fff"/>')}</span>`;
function petTalkLabel(s,mode){const st=$('#prstat'),l=$('#prstatl'),bl=$('#prtalkl'),bi=$('#prtalki');
 if(!mode){if(st)st.hidden=true;if(bl)bl.textContent='Tap to talk';if(bi)bi.innerHTML=ic('micw');return}
 if(bl)bl.textContent='Stop';if(bi)bi.innerHTML=PET_STOPI;
 if(st){st.hidden=false;st.className='pr-status '+mode}if(l)l.textContent=s}
function petBindTalk(btn){if(!btn)return;
 btn.addEventListener('click',e=>{e.preventDefault();if(PET.live&&PET.live.on)petLiveStop(true);else petLiveStart(btn)});
 btn.addEventListener('contextmenu',e=>e.preventDefault())}
async function petLiveStart(btn){if(PET.busy)return;petUnlockVoice();try{speechSynthesis.cancel()}catch(e){}
 const can=await petCan();
 if(!PET_SR&&!(can.audio&&navigator.mediaDevices&&window.MediaRecorder)){petSay(petLine('nomic'),{voice:false,tr:"This browser can't hear voices. Tap Type to write to Neko."});return}
 PET.live={on:true,empty:0,btn};btn.classList.add('live');$$('.pr-type,.pr-chips').forEach(x=>x.remove());Sound.t&&Sound.t(880,.06,'sine',.05);petTurn()}
function petLiveStop(user){const lv=PET.live;if(!lv)return;lv.on=false;try{lv.rec&&lv.rec.abort()}catch(e){}try{lv.mr&&lv.mr.abort()}catch(e){}clearTimeout(lv.sil);clearTimeout(lv.max);
 petWave(false);const b=lv.btn;if(b){b.classList.remove('live','rec','busy','speaking')}petTalkLabel('',null);PET.room&&PET.room.setListening(false);
 const x=$('#prlive');x&&x.remove();if(user){try{speechSynthesis.cancel()}catch(e){}if(PET_AUD)try{PET_AUD.pause()}catch(e){}PET.room&&PET.room.setTalking(false)}PET.live=null}
async function petTurn(){const lv=PET.live;if(!lv||!lv.on)return;const btn=lv.btn,tl=petTalkLang(),can=await petCan();
 btn.classList.remove('busy','speaking');btn.classList.add('rec');petTalkLabel('Listening…','listen');PET.room&&PET.room.setListening(true);
 let said='',audio=null,err='';
 if(PET_SR){petWave(true);
  const rec=lv.rec=petListen(tl.code,txt=>{if(!txt)return;petBubble('me',txt,{live:true,id:'prlive'});clearTimeout(lv.sil);lv.sil=setTimeout(()=>{try{rec.stop()}catch(e){}},1100)},{continuous:false,onSound:petPulse});
  if(!rec){petLiveStop();return}
  lv.max=setTimeout(()=>{try{rec.stop()}catch(e){}},20000);
  const r=await rec.done;clearTimeout(lv.sil);clearTimeout(lv.max);if(!lv.on)return;said=r.text;err=r.err}
 else{let mr=null;try{mr=lv.mr=await petRecorder()}catch(e){err='not-allowed'}
  if(mr){petWave(true,{stream:mr.stream});
   // simple voice detection: wait for speech, then for one second of quiet
   await new Promise(res=>{const t0=Date.now();let spoke=0,quiet=0;const iv=setInterval(()=>{if(!lv.on){clearInterval(iv);res();return}const l=PET_WAVE.lv;
    if(l>.12){spoke+=100;quiet=0}else if(spoke>300)quiet+=100;if((spoke>300&&quiet>=1000)||Date.now()-t0>20000||(!spoke&&Date.now()-t0>8000)){clearInterval(iv);res()}},100)});
   if(!lv.on)return;audio=await mr.stop();if(audio&&audio.data&&audio.data.length<2000)audio=null}}
 petWave(false);btn.classList.remove('rec');PET.room&&PET.room.setListening(false);
 if(err==='not-allowed'||err==='service-not-allowed'){petLiveStop();petSay(petLine('nomic'),{voice:false,tr:petLine('nomic',uiL())});return}
 const lvb=$('#prlive');if(lvb)lvb.removeAttribute('id');
 if(!said&&!audio){lv.empty++;lvb&&lvb.remove();
  if(lv.empty>=2){petLiveStop();petHint('Tap the talk button when you want to chat again',2600);return}
  petTurn();return}
 lv.empty=0;lvb&&lvb.remove();if(said)petBubble('me',said);
 btn.classList.add('busy');petTalkLabel('Neko is thinking…','think');
 await petReply(said,tl,audio,{live:true});
 if(PET.live===lv&&lv.on)petTurn()}
function petTypeBox(){const r=$('#petroom');if(!r)return;let b=$('.pr-type',r);if(b){b.remove();$$('.pr-chips',r).forEach(x=>x.remove());return}
 if(PET.live&&PET.live.on)petLiveStop(true);
 b=document.createElement('form');b.className='pr-type';b.innerHTML=`<input id="prin" maxlength="300" placeholder="Say something to Neko…" autocomplete="off" aria-label="Message to Neko"><button class="btn sm" type="submit">Send</button>`;r.appendChild(b);
 const chips=document.createElement('div');chips.className='pr-chips';
 chips.innerHTML=['Hi Neko! How are you?','Tell me a joke','How do I say “thank you”?','Teach me a new word'].map(t=>`<button class="pr-chip" type="button">${esc(t)}</button>`).join('');r.appendChild(chips);
 const send=async t=>{t=String(t||'').trim();if(!t||PET.busy)return;petBubble('me',t);await petReply(t,petTalkLang(),null)};
 $$('.pr-chip',chips).forEach(c=>c.onclick=()=>{Sound.tap();send(c.textContent)});
 const inp=$('#prin',b);inp.focus();b.onsubmit=e=>{e.preventDefault();const t=inp.value;inp.value='';send(t)}}

function petState(){const r=PET&&PET.room;if(!r)return 'Neko is in the room.';const where={box:'in your cardboard box',sofa:'on the sofa',table:'on the table',books:'on top of the books',floor:'on the floor'}[r.spot]||'in the room';
 return `Neko is ${where}. ${r.radioOn?'The radio is playing music. ':''}It is ${r.sky==='night'?'night':r.sky==='evening'?'evening':'daytime'} (${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}). Mood hearts: ${petJoy()}/5.`}
function petLenRule(said,withAudio){const n=String(said||'').trim().split(/\s+/).filter(Boolean).length,c=String(said||'').replace(/\s/g,'').length,cjk=/[\u3040-\u30ff\u4e00-\u9fff]/.test(said||''),w=cjk?Math.ceil(c/3):n;
 if(withAudio&&!said)return 'Keep it about as long as what they said: if it was a short phrase, answer in one short sentence of at most 8 words.';
 if(w<=5)return 'They wrote only a few words, so answer in ONE short sentence of at most 8 words.';
 if(w<=15)return 'Answer in one or two short sentences, at most 20 words.';
 return 'They said a lot, so you may answer in up to three short sentences, at most 40 words.'}
function petPrompt(said,tl,withAudio){const hist=PET.chat.slice(-10).map(m=>(m.me?'Learner':'Neko')+': '+m.t).join('\n')||'(this is the first message)';
 const lr=petLearn(),ui=PET_UI_NAME[uiL()]||'English',lv=S.level||'A1',me=myName(),same=lr.k===uiL();
 return `CHARACTER: You are Neko, the pet cat of ${me}, a learner in Polyneco, a language-learning app. You live in a cozy room with a sofa, books, a radio and a wool basket. You are warm, cheerful and gently funny: kind, playful cat humour (naps, snacks, chasing things), never sarcastic, mean, rude or embarrassing. A small joke only when it fits; a normal friendly answer is fine too.
RULES:
- Talk like a real friend in a live conversation. If they greet you, greet them back warmly. If they ask a question, answer it properly and correctly (facts, maths, homework, language questions, advice), simply and clearly.
- "reply" is what Neko says out loud, in ${lr.name}, at a level a ${lv} learner of ${lr.name} can follow.
- LENGTH: match the learner. ${petLenRule(said,withAudio)} Short question, short answer: "How are you?" gets something like "Good! And you?" Never give a speech.
- ${same?'"tr" is an empty string.':`"tr" is the same reply translated into ${ui}, so the learner understands it.`}
- Plain text only: no emoji, no emoticons, no markdown, no lists, no links.
- The learner may talk to you in ${tl.name} or in ${lr.name}. If what they said is unclear, guess the most likely meaning and answer that; only ask them to repeat if it is really impossible to understand.
- If they ask how to say something, give it in ${lr.name} with a simple sound-alike pronunciation.
- Stay kind and safe for all ages. You are Neko the cat: never say you are an AI, a bot or a model.
- "mood" is how Neko feels about this moment, one of: happy, laugh, love, surprised, sad, curious, think, wave.
ROOM NOW: ${petState()}
CHAT SO FAR:
${hist}
${withAudio?`The learner's new voice message is attached as audio. First write down exactly what they said in "heard".
Answer with JSON only: {"heard":"<what they said>","reply":"<Neko, in ${lr.name}>","tr":"<translation>","mood":"happy"}`:`Learner: ${said}
Answer with JSON only: {"reply":"<Neko, in ${lr.name}>","tr":"<translation>","mood":"happy"}`}`}
async function petReply(said,tl,audio,{live=false}={}){PET.busy=true;PET.room&&PET.room.react('think');
 const typing=petBubble('neko','…',{live:true});if(typing)typing.innerHTML='<span class="pr-dots"><i></i><i></i><i></i></span>';
 let out=null;
 try{const t=await Promise.race([petAI(petPrompt(said,tl,!!audio),{kind:'cat',audio}),new Promise((_,j)=>setTimeout(()=>j(new Error('slow')),16000))]);
  const o=petJSON(t);if(o&&audio&&o.heard){said=petClean(o.heard).slice(0,300);petBubble('me',said)}
  const reply=o&&typeof o.reply==='string'?o.reply:String(t||'').replace(/^[\s"{]+|[\s"}]+$/g,'').slice(0,400);
  if(petClean(reply))out={text:petClean(reply),tr:o&&typeof o.tr==='string'?petClean(o.tr):'',mood:o&&o.mood}}
 catch(e){console.warn('Neko reply',e&&e.message)}
 typing&&typing.remove();
 if(!out)out=petLocal(said,tl);
 if(said)PET.chat.push({me:1,t:said});PET.chat.push({t:out.text});if(PET.chat.length>30)PET.chat.splice(0,PET.chat.length-30);
 S.petTalks=(S.petTalks||0)+1;if(S.petTalks%3===1)petJoyUp(1);else save();
 const mood=/^(happy|laugh|love|surprised|sad|curious|wave)$/.test(out.mood||'')?out.mood:'happy';PET.room&&PET.room.react(mood);
 const lv=PET.live;if(lv&&lv.btn){lv.btn.classList.remove('busy');lv.btn.classList.add('speaking');petTalkLabel('Neko is talking…','talk');petWave(true,{talk:true})}
 PET.busy=false;
 await petSay(out.text,{code:petLearn().code,tr:out.tr});
 if(lv&&lv.btn)lv.btn.classList.remove('speaking')}
/* built-in replies for when the AI can't be reached: a few real answers, then an honest "ask me again" */
function petLocal(said,tl){const s=String(said||'').toLowerCase().normalize('NFKC'),P=k=>Object.assign(petPair(k),{mood:k==='joke'||k==='joke2'?'laugh':k==='feel'?'sad':k==='love'?'love':'happy'});
 if(!s)return P('deaf');
 if(/\b(hi|hello|hey|hola|bonjour|salut|hallo|yo)\b|こんにちは|こんばんは|おはよう|やあ|你好|您好|嗨|مرحب|السلام|أهلا/.test(s)&&!/how are|cómo|ça va|wie geht|元気|好吗|كيف حال/.test(s))return P('greet');
 if(/how are you|how's it going|cómo estás|qué tal|ça va|comment vas|wie geht|元気|调子|你好吗|كيف حال/.test(s))return P('how');
 if(/your name|who are you|te llamas|quién eres|t'appelles|qui es-tu|heißt du|wer bist|名前|だれ|名字|你是谁|اسمك|من أنت/.test(s))return P('name');
 if(/thank|gracias|merci|danke|ありがと|谢谢|شكر/.test(s))return P('thanks');
 if(/\b(bye|goodbye|see you)\b|adiós|hasta luego|au revoir|tschüss|さようなら|またね|再见|مع السلامة|وداع/.test(s))return P('bye');
 if(/joke|funny|chiste|blague|witz|ジョーク|笑|笑话|نكتة/.test(s))return P(Math.random()<.5?'joke':'joke2');
 if(/help|what can you|ayuda|aide|hilfe|できること|助け|帮助|مساعدة/.test(s))return P('help');
 if(/sad|tired|bored|lonely|triste|cansad|fatigu|müde|traurig|悲し|疲れ|つかれ|难过|累|حزين|متعب/.test(s))return P('feel');
 if(/love you|like you|te quiero|je t'aime|hab dich lieb|好き|喜欢你|أحبك/.test(s))return P('love');
 if(/hungry|food|eat|hambre|faim|hunger|お腹|ごはん|饿|جائع/.test(s))return P('hungry');
 if(/time|hora|heure|uhr|何時|几点|الساعة/.test(s)){const d=new Date(),t=`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;return {text:t,tr:'',mood:'happy'}}
 const m=s.replace(/[x×]/g,'*').replace(/÷/g,'/').match(/(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)/);
 if(m){const a=+m[1],b=+m[3],r={'+':a+b,'-':a-b,'*':a*b,'/':b?a/b:NaN}[m[2]];if(isFinite(r)){const v=String(Math.round(r*1000)/1000);return {text:`${m[1]} ${m[2]} ${m[3]} = ${v}`,tr:'',mood:'happy'}}}
 return P(AI11_URL||AI11.fn?'unsure':'offline')}

/* ---------- pronunciation practice ---------- */
const PRON={row:null,last:null,speed:'normal'};
/* Japanese: what the browser hears often comes back in kanji, while the course writes kana.
   The app's own dictionary (word|reading) turns kanji back into kana, then both sides are compared as sounds (romaji). */
let PET_JA=null,PET_JAM=null;
function petJaDict(){if(PET_JA)return PET_JA;
 PET_JA=fetch(new URL('dict/ja.json',document.baseURI).href).then(r=>r.json()).then(rows=>{const m=new Map(),K=/[\u4e00-\u9fff々]/;
  for(const x of rows){if(!x)continue;const [w,rd]=String(x).split('|');if(!w||!rd||w===rd||!K.test(w)||K.test(rd))continue;if(!m.has(w))m.set(w,rd);
   let i=0;while(i<w.length&&i<rd.length&&w[w.length-1-i]===rd[rd.length-1-i])i++;
   if(i>0&&i<w.length){const sw=w.slice(0,w.length-i),sr=rd.slice(0,rd.length-i);if(sw&&sr&&!m.has(sw))m.set(sw,sr)}}
  return(PET_JAM=m)}).catch(()=>{PET_JA=null;return(PET_JAM=new Map())});return PET_JA}
function petKana(s){const m=PET_JAM;if(!m||!m.size)return s;let o='';
 for(let i=0;i<s.length;){let hit=0;if(/[\u4e00-\u9fff々]/.test(s[i])){for(let n=Math.min(8,s.length-i);n>0;n--){const k=s.substr(i,n);if(m.has(k)){o+=m.get(k);i+=n;hit=1;break}}}if(!hit){o+=s[i];i++}}return o}
const petJaRom=s=>kanaRomaji(petKana(s)).toLowerCase().replace(/[^a-z]/g,'').replace(/ou/g,'o').replace(/oo/g,'o').replace(/uu/g,'u').replace(/ii/g,'i').replace(/ee/g,'e').replace(/aa/g,'a').replace(/ei/g,'e');
const PRON_RATE={fast:1.25,normal:1,slow:.6},PRON_NEXTSPD={fast:'normal',normal:'slow',slow:'fast'},PRON_SPDL={fast:'Fast',normal:'Normal',slow:'Slow'};
function pronSay(text,code,speed){speed=speed||'normal';if(speed==='normal'){speak(text,code);return}
 if(S.sound===false)return;const rate=PRON_RATE[speed]||1,lg=code.slice(0,2).toLowerCase();
 try{stopVoice()}catch(e){}
 let c=null;try{c=typeof clipFor==='function'?clipFor(text,lg):null}catch(e){}
 if(c){try{const a=new Audio(c);a.playbackRate=rate;a.preservesPitch=true;a.webkitPreservesPitch=true;const p=a.play();if(p&&p.catch)p.catch(()=>pronTTS(text,code,rate));return}catch(e){}}
 pronTTS(text,code,rate)}
function pronTTS(text,code,rate){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=code;u.rate=rate<1?.55:rate>1?1.3:1;const vs=speechSynthesis.getVoices(),v=vs.find(x=>x.lang&&x.lang.toLowerCase().startsWith(code.slice(0,2).toLowerCase()));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){speak(text,code)}}
function pronPool(){const lg=L();let keys=[];try{keys=recentKeys()}catch(e){}
 const lvKeys=k=>(UNITS[k]||[]).map((u,i)=>unitKey(k,i));
 try{LEVELS.forEach(l=>{if(lvlIdx(l.id)<=lvlIdx(S.level||'A1'))keys.push(...lvKeys(l.id))})}catch(e){}
 keys=[...new Set(keys)];
 const pool=sentPool(keys).filter(({r})=>{const s=sRaw(r,lg);if(typeof s!=='string')return false;const p=s.replace(/[{}]/g,'');return p.length>=3&&p.length<=(lg==='ja'?28:70)});
 return pool}
function pronNext(){const pool=pronPool();if(!pool.length)return null;let x;for(let i=0;i<6;i++){x=pool[Math.floor(Math.random()*pool.length)];if(!PRON.row||x.r!==PRON.row)break}PRON.row=x.r;PRON.last=null;return x.r}
const PET_KANA=(()=>{const t='あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ぁa ぃi ぅu ぇe ぉo ゔvu';const m={};t.split(' ').forEach(p=>m[p[0]]=p.slice(1));return m})();
const petHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
function kanaRomaji(s){s=petHira(s);let o='';for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];
 if(c==='っ'){const r=PET_KANA[n]||'';o+=r?r[0]:'';continue}
 if(c==='ー'){o+=o.slice(-1);continue}
 const r=PET_KANA[c];if(r===undefined){o+=c;continue}
 if(n&&'ゃゅょ'.includes(n)){const y={'ゃ':'a','ゅ':'u','ょ':'o'}[n];o+=(/^(shi|chi|ji)$/.test(r)?r.slice(0,-1):r.slice(0,-1)+'y')+y;i++;continue}
 o+=r}return o}
function pronSyl(w,lg){const s=String(w).replace(/[^\p{L}\p{M}ー]/gu,'');if(!s)return [];
 if(lg==='ja'){const out=[];for(const c of s){if('ゃゅょぁぃぅぇぉャュョァィゥェォ'.includes(c)&&out.length)out[out.length-1]+=c;else out.push(c)}return out}
 if(lg==='ar')return [s];
 const V='aeiouyàáâäãåèéêëìíîïòóôöõùúûüœæ';const m=s.match(new RegExp(`[^${V}]*[${V}]+(?:[^${V}]*$)?`,'gi'));return m&&m.length?m:[s]}
function pronNorm(s,lg){s=String(s||'').toLowerCase().normalize('NFKC').replace(/['’`´]/g,'').replace(/[\p{P}\p{S}]/gu,' ');
 if(lg==='ar')s=s.replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا');
 if(lg==='ja')return petJaRom(petHira(s).replace(/\s+/g,''));return s.trim()}
const pronFold=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
function petLev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const petSim=(a,b)=>{a=pronFold(a);b=pronFold(b);if(a===b)return 1;return 1-petLev(a,b)/Math.max(a.length,b.length)};
function pronTokens(row,lg){const raw=sRaw(row,lg).replace(/[{}]/g,'');return raw.split(/\s+/).filter(Boolean).map(t=>({t,n:pronNorm(t,lg)})).filter(x=>x.n||x.t)}
function pronCheck(row,lg,heardList){const toks=pronTokens(row,lg).filter(x=>x.n);let best=null;
 for(const h of heardList.filter(Boolean)){let ok;
  if(lg==='ja'||lg==='zh'){const T=toks.map(x=>x.n).join(''),H=pronNorm(h,lg);const dp=Array.from({length:T.length+1},()=>new Array(H.length+1).fill(0));
   for(let i=1;i<=T.length;i++)for(let j=1;j<=H.length;j++)dp[i][j]=T[i-1]===H[j-1]?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
   const hit=new Array(T.length).fill(false);let i=T.length,j=H.length;while(i&&j){if(T[i-1]===H[j-1]){hit[i-1]=true;i--;j--}else if(dp[i-1][j]>=dp[i][j-1])i--;else j--}
   let p=0;ok=toks.map(x=>{const seg=hit.slice(p,p+x.n.length);p+=x.n.length;return seg.filter(Boolean).length/Math.max(1,seg.length)>=.6})}
  else{const H=pronNorm(h,lg).split(/\s+/).filter(Boolean),T=toks.map(x=>x.n),m=T.length,n=H.length;const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));
   for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)dp[i][j]=petSim(T[i-1],H[j-1])>=.75?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
   ok=new Array(m).fill(false);let i=m,j=n;while(i&&j){if(petSim(T[i-1],H[j-1])>=.75&&dp[i][j]===dp[i-1][j-1]+1){ok[i-1]=true;i--;j--}else if(dp[i-1][j]>=dp[i][j-1])i--;else j--}}
  const score=Math.round(ok.filter(Boolean).length/Math.max(1,ok.length)*100);
  if(!best||score>best.score)best={heard:h,score,words:toks.map((x,i)=>({w:x.t,ok:ok[i]}))}}
 return best||{heard:'',score:0,words:toks.map(x=>({w:x.t,ok:false}))}}
const PRON_TIP={
 ja:'Say every beat evenly, like a little drum: each kana is one beat. A long mark ー or a small っ takes a whole beat too.',
 es:'Spanish vowels are short and pure: a, e, i, o, u never glide. Stress the syllable shown in red.',
 fr:'Keep your lips rounded for u and eu, and let the last consonant stay quiet unless it is c, r, f or l.',
 de:'Make long vowels really long, say ch softly in your throat, and keep the w like an English v.',
 ar:'Take it slowly and keep the sounds from the throat (ع, ح, ق) deep and clear.',
 en:'Stress the strong syllable shown in red and let the small words in between stay light.',
 zh:'Follow the tone of each syllable: high, rising, dipping or falling.'};
function pronHot(syl,lg){if(syl.length<2)return 0;if(lg==='es'||lg==='en'||lg==='de')return syl.length>2?syl.length-2:0;if(lg==='fr')return syl.length-1;return -1}

function pronPanel(){const r=$('#petroom');if(!r)return;$$('.pr-panel',r).forEach(x=>x.remove());const lg=L();if(lg==='ja')petJaDict();
 const row=PRON.row||pronNext();
 const p=document.createElement('div');p.className='pr-panel';r.appendChild(p);
 if(!row){p.innerHTML=`<button class="x" id="px" aria-label="Close">✕</button><h3 class="h3">Speak with Neko</h3><p class="small muted b mt8">Finish a lesson first, then come back to practise its sentences.</p>`;$('#px',p).onclick=()=>p.remove();return}
 const draw=()=>{const res=PRON.last,toks=pronTokens(row,lg),rm=sRom(row,lg),mean=sMeanUI(row,lg),ar=lg==='ar',ja=lg==='ja';
  const words=res?res.words:toks.map(x=>({w:x.t,ok:null}));
  p.innerHTML=`<button class="x" id="px" aria-label="Close">✕</button>
   <span class="pr-tag">${flag(lg)}SAY IT LIKE NEKO</span>
   <div class="pr-target"><div class="pr-words ${ar?'rtl':''} ${ja?'ja':''} noi18n" id="pw">${words.map((w,i)=>`<span class="pr-w ${w.ok===true?'ok':w.ok===false?'bad':''}" data-wi="${i}" ${w.ok===false?'role="button" tabindex="0"':''}>${esc(w.w)}</span>`).join('')}</div>
    ${rm?`<div class="pr-rom noi18n">${esc(rm)}</div>`:''}${mean?`<div class="pr-mean noi18n">${esc(mean)}</div>`:''}</div>
   <div class="pr-row"><button class="pr-sbtn spk" id="pl">${ic('speaker')}Listen</button><button class="pr-sbtn spd" id="ps" aria-label="Speed">${PRON.speed==='slow'?ic('turtle'):''}<b>${PRON_SPDL[PRON.speed]}</b></button><button class="pr-sbtn" id="pn">${ic('replay')}New</button></div>
   ${res?`<div class="pr-score"><span class="ring" style="background:${res.score>=80?'var(--green)':res.score>=50?'var(--sun)':'var(--o400)'}">${res.score}%</span><div class="grow"><div class="stars">${'★'.repeat(res.score>=90?3:res.score>=60?2:res.score>0?1:0)}${'☆'.repeat(3-(res.score>=90?3:res.score>=60?2:res.score>0?1:0))}</div><div class="small b" style="color:var(--ink2)">${res.score>=80?'Great job! Neko is proud of you.':res.words.some(w=>!w.ok)?'Almost! Tap a red word to learn how to say it.':'Almost! Try again.'}</div></div></div>
    <div class="pr-heard">You said: <b class="noi18n">${esc(res.heard||'…')}</b>${res.ai?'':' '}</div>${res.cheer?`<div class="pr-tip noi18n">${esc(petClean(res.cheer))}</div>`:''}${res.pending?`<div class="pr-tip"><span class="pr-dots"><i></i><i></i><i></i></span> Neko is listening closely…</div>`:''}`:''}
   <div id="pteach"></div>
   ${!res||res.pending?`<button class="pr-rec" id="pr">${ic('micw')}<span>${res?'Try again':'Tap and say it'}</span></button>`
    :res.score>=80?`<div class="pr-next"><button class="pr-rec ghost" id="pr">${ic('micw')}<span>Again</span></button><button class="pr-rec" id="pnx"><span>Next</span></button></div>`
    :`<div class="pr-next"><button class="pr-rec" id="pr">${ic('micw')}<span>Try again</span></button><button class="pr-rec ghost" id="pnx"><span>Next</span></button></div>`}`;
  
  $('#px',p).onclick=()=>{rec&&rec.cancel();p.remove()};
  $('#pl',p).onclick=()=>pronSay(sPlain(row,lg),LANGS[lg].code,PRON.speed);
  $('#ps',p).onclick=()=>{PRON.speed=PRON_NEXTSPD[PRON.speed]||'normal';const b=$('#ps',p);b.innerHTML=`${PRON.speed==='slow'?ic('turtle'):''}<b>${PRON_SPDL[PRON.speed]}</b>`;pronSay(sPlain(row,lg),LANGS[lg].code,PRON.speed)};
  $('#pn',p).onclick=()=>{rec&&rec.cancel();pronNext();pronPanel()};
  const nx=$('#pnx',p);if(nx)nx.onclick=()=>{Sound.tap();rec&&rec.cancel();pronNext();pronPanel()};
  $('#pr',p).onclick=()=>rec?rec.finish():startRec();
  $$('.pr-w.bad',p).forEach(b=>b.onclick=()=>pronTeach(+b.dataset.wi));
 };
 let rec=null;
 const startRec=async()=>{if(PET.live&&PET.live.on)petLiveStop(true);const can=await petCan();try{speechSynthesis.cancel()}catch(e){}
  const sr=petListen(LANGS[lg].code,txt=>{const h=$('.pr-heard b',p);if(h)h.textContent=txt});let mr=null;
  if(can.audio){try{mr=await petRecorder()}catch(e){}}
  if(!sr&&!mr){petBubble('neko',"This browser can't check speaking yet. Try Chrome, Edge or Safari.");return}
  PET.room&&PET.room.setListening(true);
  const b=$('#pr',p);b.classList.add('rec');b.innerHTML=`${ic('micw')}<span>Listening… tap when done</span>`;
  const auto=setTimeout(()=>rec&&rec.finish(),12000);
  rec={cancel(){clearTimeout(auto);sr&&sr.abort();mr&&mr.abort();rec=null;PET.room&&PET.room.setListening(false)},
   async finish(){clearTimeout(auto);const me=rec;rec=null;PET.room&&PET.room.setListening(false);b.classList.remove('rec');b.innerHTML=`${ic('micw')}<span>Checking…</span>`;
    const r1=sr?await sr.stop():{text:'',alts:[]};const audio=mr?await mr.stop():null;
    if(r1.err==='not-allowed'){petSay(petLine('nomic',uiL()),{voice:false});draw();return}
    if(lg==='ja')await petJaDict();
    const list=[r1.text,...(r1.alts||[]).flat()];
    let res=pronCheck(row,lg,list);res.pending=!!(audio&&audio.data);PRON.last=res;draw();
    if(audio&&audio.data){try{const t=await petAI(pronPrompt(row,lg),{kind:'pron',audio});const o=petJSON(t);
      if(o&&Array.isArray(o.words)&&o.words.length===res.words.length){res={heard:String(o.heard||res.heard).slice(0,300),words:res.words.map((w,i)=>({w:w.w,ok:!!o.words[i].ok,tip:String(o.words[i].tip||'').slice(0,240)})),ai:1,cheer:String(o.cheer||'').slice(0,200)};res.score=Math.round(res.words.filter(w=>w.ok).length/Math.max(1,res.words.length)*100)}
      else res.pending=false}catch(e){res.pending=false}
     res.pending=false;if(p.isConnected&&PRON.row===row){PRON.last=res;draw()}}
    pronReward(res)}};
 };
 draw();
 function pronTeach(i){const res=PRON.last;if(!res)return;const w=res.words[i];if(!w)return;const syl=pronSyl(w.w,lg),hot=pronHot(syl,lg),rom=lg==='ja'?kanaRomaji(w.w.replace(/[\p{P}\p{S}]/gu,'')):'';
  const t=$('#pteach',p);$$('.pr-w',p).forEach(x=>x.style.outline='');const el=$(`[data-wi="${i}"]`,p);if(el)el.style.outline='3px solid var(--o400)';
  t.innerHTML=`<div class="pr-teach"><span class="tag" style="background:#FFE4E6;color:#E0434B">How to say it</span><div class="tw ${lg==='ja'?'ja':''} ${lg==='ar'?'ar':''} noi18n">${esc(w.w.replace(/[\p{P}]/gu,''))}</div>${rom&&!/[^\x00-\x7F]/.test(rom)?`<div class="pr-rom noi18n">${esc(rom)}</div>`:''}
   ${syl.length>1?`<div class="pr-syl noi18n">${syl.map((s,k)=>`<span class="${k===hot?'hot':''}">${esc(s)}</span>`).join('')}</div>`:''}
   <div class="pr-tip ${w.tip?'noi18n':''}">${esc(w.tip||PRON_TIP[lg]||PRON_TIP.en)}</div>
   <div class="pr-row"><button class="pr-sbtn spk" id="tl">${ic('speaker')}Listen</button><button class="pr-sbtn" id="ts">${ic('turtle')}Slow</button><button class="pr-sbtn" id="tt">${ic('micw')}Try it</button></div></div>`;
  
  const word=w.w.replace(/[\p{P}]/gu,'');
  $('#tl',t).onclick=()=>speak(word,LANGS[lg].code);
  $('#ts',t).onclick=()=>{pronSlow(word,LANGS[lg].code);const ss=$$('.pr-syl span',t);ss.forEach((s,k)=>setTimeout(()=>{ss.forEach(x=>x.classList.remove('hot'));s.classList.add('hot')},k*420))};
  $('#tt',t).onclick=async()=>{if(lg==='ja')await petJaDict();const b=$('#tt',t);const sr=petListen(LANGS[lg].code);if(!sr){petBubble('neko',"This browser can't check speaking yet.");return}
   b.innerHTML=`${ic('micw')}<span>…</span>`;PET.room&&PET.room.setListening(true);setTimeout(async()=>{const r2=await sr.stop();PET.room&&PET.room.setListening(false);const heard=[r2.text,...(r2.alts||[]).flat()].filter(Boolean);
    const good=heard.some(h=>lg==='ja'||lg==='zh'?pronNorm(h,lg).includes(pronNorm(word,lg)):pronNorm(h,lg).split(/\s+/).some(x=>petSim(x,pronNorm(word,lg))>=.75));
    if(good){w.ok=true;res.score=Math.round(res.words.filter(x=>x.ok).length/res.words.length*100);PET.room&&PET.room.react('star');PET.room&&PET.room.meow('happy');Sound.good();draw()}
    else{b.innerHTML=`${ic('micw')}<span>Again</span>`;PET.room&&PET.room.react('think');Sound.bad()}},1900)};
  pronSlow(word,LANGS[lg].code)}
}
function pronSlow(text,code){if(S.sound===false)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=code;u.rate=.55;const vs=speechSynthesis.getVoices(),v=vs.find(x=>x.lang&&x.lang.toLowerCase().startsWith(code.slice(0,2).toLowerCase()));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){speak(text,code)}}
function pronPrompt(row,lg){const toks=pronTokens(row,lg).filter(x=>x.n).map(x=>x.t),ui=PET_UI_NAME[uiL()]||'English';
 return `TASK: pronunciation check for a language learner.
Target sentence (${LANGS[lg].name}): "${sPlain(row,lg)}"
Target words, in order: ${JSON.stringify(toks)}
The learner's recording of this sentence is attached as audio.
1. Write down exactly what you hear them say in "heard" (in ${LANGS[lg].name} script).
2. For each target word, in the same order, set "ok": true if it was said clearly enough for a native speaker to understand it, false if it was missing, a different word, or badly mispronounced. Judge the sound only: the same word written in kanji, hiragana, katakana or another spelling counts as the same word.
3. For each word that is not ok, write "tip": one short sentence in ${ui} on how to pronounce it, with a simple sound-alike spelling (for example "ku-da-SAI").
4. "cheer": one short, warm, encouraging line from Neko the cat, in ${ui}. No emoji.
Answer with JSON only: {"heard":"...","words":[{"w":"<target word>","ok":true,"tip":""}],"cheer":"..."}`}
function pronReward(res){if(!res)return;S.petPron=(S.petPron||0)+1;
 if(res.score>=80){S.coins+=3;Sound.coin&&Sound.coin();PET.room&&PET.room.react('star');PET.room&&PET.room.meow('happy');petJoyUp(1);toast(`${ic('coin')} +3 coins for great speaking!`)}
 else{PET.room&&PET.room.react(res.score>=50?'happy':'think');save()}}

/* Settings › Change mode */
function modeSheet(){const v=sheet(`<h2 class="h2">Change mode</h2><p class="small muted b mt8">Choose what the first tab shows.</p>
  <div class="modegrid mt16">
   <button class="modecard ${!petMode()?'on':''}" data-mode="community"><span class="mart">${TB.community}</span><b>Community</b><span class="tiny muted b">Chat with other learners</span></button>
   <button class="modecard cat ${petMode()?'on':''}" data-mode="cat"><span class="mart">${TB.pet}</span><b>Cat Section</b><span class="tiny muted b">Play and talk with Neko in a 3D room</span><span class="new">NEW</span></button>
  </div>`);
 $$('[data-mode]',v).forEach(b=>b.onclick=()=>{const m=b.dataset.mode;Sound.good();S.mode=m;save();v.close();toast(`${m==='cat'?TB.pet.replace('<svg','<svg style="width:20px;height:20px"'):ic('chatI')} ${m==='cat'?'Cat Section is on!':'Community is back!'}`);go(m==='cat'?'pet':'community')})}

/* ===== Alpha 1.3: the learning path is a walk through Neko's 3D house =====
   Home shows the house (kitchen, bedroom, garden, lobby, kitchen, laundry room, common room): one room per unit,
   one glowing paw mat per lesson, a chest after lesson 3 and a story book at the end of each room.
   The HUD keeps what Home had: language, level, fish, Paw Trail, daily goal and the recent-lesson card.
   Settings-free switch: the list button on the card goes back to the classic list (S.homeStyle='list'). */
Object.assign(IC,{
 menu:()=>svg('0 0 40 40',`<g fill="currentColor"><rect x="7" y="9" width="26" height="5" rx="2.5"/><rect x="7" y="18" width="26" height="5" rx="2.5"/><rect x="7" y="27" width="26" height="5" rx="2.5"/></g>`),
 house:(c='currentColor')=>svg('0 0 40 40',`<path d="M5 19L20 6l15 13" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 17v15a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V17L20 9Z" fill="${c}"/><path d="M16 34v-8a4 4 0 0 1 8 0v8" fill="#fff" opacity=".9"/>`)
});
const HP_ROOMS=['Kitchen','Bedroom','Garden','Lobby','Kitchen','Laundry room','Common room'];
const HP_SKC=['#F07A1F','#3BA8F5','#9B7BF7','#F5B524','#FF6FA8'];
const HP_PER=7;
let HP=null;
const hpMode=()=>S.homeStyle!=='list'&&!window.__hpNoGL;
function hpState(){
 const key=recentKeys()[0],u0=unitOf(key),lv=u0.lv,us=UNITS[lv];
 let ci=u0.i,cj=progOf(key).findIndex(x=>!x);
 if(cj<0&&ci+1<us.length&&playable(us[ci+1])){ci++;cj=progOf(unitKey(lv,ci)).findIndex(x=>!x);if(cj<0)cj=0}
 if(cj<0)cj=0;
 const chs=Math.ceil(us.length/HP_PER),autoCh=Math.floor(ci/HP_PER);
 const ch=S.hpCh&&S.hpCh.lv===lv&&S.hpCh.at===key?Math.min(chs-1,S.hpCh.ch):autoCh;
 const units=us.slice(ch*HP_PER,ch*HP_PER+HP_PER).map((u,k)=>{const i=ch*HP_PER+k,kk=unitKey(lv,i);
  return {key:kk,num:i+1,name:u.name,done:progOf(kk).map(Boolean),locked:!levelOpen(lv)||!playable(u),color:u.color,room:i%7,chest:!!(S.chests||{})[kk],
   skills:SKILLS.map((s,j)=>({name:s.name,color:HP_SKC[j]}))}});
 return {key,lv,us,ci,cj,ch,chs,units,cur:{u:ci-ch*HP_PER,j:cj}};
}
function homePathView(){
 const st=hpState(),cl=curLevel(),lp=Math.round(levelPct(cl)*100),ck=unitKey(st.lv,st.ci),cu=unitOf(ck),lvo=LEVELS[lvlIdx(cu.lv)],pct=Math.round(unitPct(ck)*100);
 const goal=Math.min(100,Math.round(S.dayFish/(S.goal*10)*100)),ring=`conic-gradient(var(--o500) ${goal*3.6}deg,var(--o100) 0)`;
 const sk=SKILLS[st.cj]||SKILLS[0];
 return `<div class="hp" id="hp">
  <div class="hp-stage" id="hpstage"><div class="hp-load"><div id="hplc" style="width:110px;height:110px"></div><span>Opening Neko's house…</span></div></div>
  <div class="hp-top" id="hptop">
   <button class="langbtn" id="langbtn" aria-label="Change language">${flag(L())}<span class="car">${IC.caret()}</span></button>
   <button class="hp-pill hp-lv" id="hplv" aria-label="Course plan"><b>${cl}</b><span class="hp-mbar"><i style="width:${lp}%"></i></span><span class="small">${lp}%</span></button>
   <button class="hp-pill" id="coins" aria-label="Fish, open shop">${ic('fish')}<span id="coinv">${S.coins}</span></button>
   <button class="hp-pill" id="trailbtn" aria-label="Paw Trail">${ic('paw')}<span>${trailCount()}</span></button>
   <button class="hp-goal" id="goalbtn" aria-label="Daily goal ${goal}%" style="background:${ring}"><span>${ic('target')}</span></button>
  </div>
  <div class="hp-roomrow">
   <button class="hp-chev" id="hpprev" aria-label="Previous room">${IC.caret()}</button>
   <button class="hp-room" id="hproom"><span class="hp-rn" id="hprn">${HP_ROOMS[st.ci%7]}</span><span class="hp-ru" id="hpru">Unit ${st.ci+1} · ${esc(cu.name)}</span></button>
   <button class="hp-chev nx" id="hpnext" aria-label="Next room">${IC.caret()}</button>
  </div>
  <div class="hp-card" id="hpcard">
   <div class="row"><span class="tag lvtag" style="background:${lvo.color}">${cu.lv} ${lvo.name}</span><span class="tiny muted b grow">Rooms ${st.ch*HP_PER+1}–${Math.min(st.us.length,st.ch*HP_PER+HP_PER)} of ${st.us.length}</span>
    <button class="hp-ib" id="hplist" aria-label="Show lessons as a list">${IC.menu?IC.menu():'≡'}</button></div>
   <div class="h3 mt8">Unit ${cu.i+1} · ${esc(cu.name)}</div>
   <div class="row mt8"><span class="hp-sk" style="background:${HP_SKC[st.cj]}">${ic(sk.icon,'#fff')}</span><span class="small b grow">Lesson ${st.cj+1} · ${sk.name}</span><b class="small" style="color:var(--o600)">${pct}%</b></div>
   <div class="bar mt8"><i style="width:${pct}%"></i></div>
   <button class="btn block mt12" id="hpgo" data-cont="${ck}">${pct>=100?'Practice again':'Continue'}</button>
  </div>
 </div>`;
}
function bindHomePath(d){
 const st=hpState(),stage=$('#hpstage',d);
 d.classList.add('hpmode');
 try{catIn($('#hplc',d),{state:'playful',wander:false})}catch(e){}
 $('#langbtn',d).onclick=e=>{e.stopPropagation();langDrop(d)};
 $('#coins',d).onclick=()=>shopSheet();
 $('#trailbtn',d).onclick=()=>trailSheet();
 $('#goalbtn',d).onclick=()=>goalSheet();
 $('#hplv',d).onclick=()=>{Sound.tap();coursePlan(curLevel())};
 $('#hplist',d).onclick=()=>{Sound.tap();S.homeStyle='list';save();go('home');toast(`${ic('paw')} List view. The house button takes you back.`)};
 $('#hpgo',d).onclick=e=>{e.stopPropagation();const k=e.currentTarget.dataset.cont,p=progOf(k);let j=p.findIndex(x=>!x);if(j<0)j=3;
  if(HP&&HP.room){HP.room.goToStation(st.ci-st.ch*HP_PER,j,()=>startSkill(k,j));setTimeout(()=>{if(TAB==='home'&&$('#hp'))startSkill(k,j)},2600)}else startSkill(k,j)};
 /* the arrows glide to the next or previous room; past the last room the house fades to the next floor */
 const setCh=c=>{Sound.tap();S.hpCh={lv:st.lv,at:st.key,ch:c};save();stage.style.transition='opacity .35s';stage.style.opacity='0';setTimeout(()=>go('home'),360)};
 const curRoom=()=>HP&&HP.room?Math.max(0,HP.room.roomIndex):st.ci-st.ch*HP_PER;
 const step=k=>{const u=curRoom()+k;if(u>=0&&u<st.units.length){Sound.tap();HP&&HP.room&&HP.room.showRoom(u);return}
  if(k<0&&st.ch>0)return setCh(st.ch-1);if(k>0&&st.ch<st.chs-1)return setCh(st.ch+1);toast(`${ic('paw')} ${k<0?'This is the first room':'More rooms are coming soon'}`)};
 $('#hpprev',d).onclick=()=>step(-1);
 $('#hpnext',d).onclick=()=>step(1);
 $('#hproom',d).onclick=e=>{const u=HP&&HP.room?HP.room.roomIndex:st.cur.u,k=st.units[Math.max(0,u)]&&st.units[Math.max(0,u)].key;if(!k)return;Sound.pop();unitCard(e.currentTarget,k)};
 const coat=(()=>{try{const k=NEKO_COATS[nkCoat()];return k?{c:k.c,t:k.t,k:k.k,b:k.b,wh:k.wh,p:k.p}:null}catch(e){return null}})();
 const at=(x,y)=>{const f=document.createElement('div');const a=APP.getBoundingClientRect();f.style.cssText=`position:absolute;left:${x-a.left-30}px;top:${y-a.top-30}px;width:60px;height:60px;pointer-events:none`;APP.appendChild(f);setTimeout(()=>f.remove(),900);return f};
 let lastPt={x:APP.getBoundingClientRect().left+APP.clientWidth/2,y:APP.getBoundingClientRect().top+APP.clientHeight/2};
 stage.addEventListener('pointerdown',e=>{lastPt={x:e.clientX,y:e.clientY}},true);
 const onEvent=(t,x)=>{
  if(t==='room'){const U=st.units[x.u];if(!U)return;$('#hprn',d)&&($('#hprn',d).textContent=HP_ROOMS[(st.ch*HP_PER+x.u)%7]);$('#hpru',d)&&($('#hpru',d).textContent=`Unit ${U.num} · ${U.name}`);return}
  if(t==='station'){const U=st.units[x.u];Sound.pop();unitCard(at(lastPt.x,lastPt.y),U.key);return}
  if(t==='locked'){toast(`${ic('lock')} ${levelOpen(st.lv)?'This unit is coming soon':'Finish the level before to open this one'}`);return}
  if(t==='chest'){const U=st.units[x.u];
   if(x.open){S.chests=S.chests||{};S.chests[U.key]=1;addFish(30);Sound.coin&&Sound.coin();confetti&&confetti(30);toast(`${ic('fish')} +30 fish from the chest!`);const v=$('#coinv',d);v&&(v.textContent=S.coins);save();return}
   toast(x.opened?`${ic('fish')} You already opened this chest`:`${ic('lock')} Finish lessons 1, 2 and 3 of this unit to open the chest`);return}
  if(t==='book'){const U=st.units[x.u];if(x.done){Sound.good();toast(`${ic('star')} Unit ${U.num} done! Here is a review quiz.`);setTimeout(()=>startSkill(U.key,3),700)}else toast(`${ic('book')} Finish the 5 lessons of this room to open the story book`);return}
  if(t==='sign'){if(x.u>=st.units.length&&st.ch<st.chs-1)setCh(st.ch+1);return}
  if(t==='cat'){return}
 };
 (window.__petMod||(window.__petMod=import(PET_JS))).then(mod=>{
  if(!d.isConnected)return;
  if(!mod.mountHousePath)throw new Error('no house');
  stage.innerHTML='';
  try{HP={room:mod.mountHousePath(stage,{units:st.units,current:st.cur,coat,sound:S.sound!==false,onEvent,pad:{top:.15,bottom:.37},nextLabel:st.ch<st.chs-1?'Upstairs':'The end',nextSub:st.ch<st.chs-1?`Units ${(st.ch+1)*HP_PER+1}–${Math.min(st.us.length,(st.ch+2)*HP_PER)}`:'More rooms soon'})}}
  catch(e){console.warn(e);window.__hpNoGL=1;go('home');return}
  if(!S.hpHello){S.hpHello=1;save();setTimeout(()=>toast(`${ic('paw')} Welcome to Neko's house! Swipe to walk through the rooms.`,3200),700)}
 }).catch(e=>{console.warn(e);window.__petMod=null;window.__hpNoGL=1;go('home')});
}
(function hpCSS(){const st=document.createElement('style');st.textContent=`
.scr.main.home.hpmode #main{overflow:hidden;padding:0}
.hp{position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#CDEBFF 0%,#FFF1E2 34%,#FFE2CC 100%)}
.hp-stage{position:absolute;inset:0}
.hp-load{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:10px;font-weight:900;color:var(--o600)}
.hp-top{position:absolute;left:14px;right:14px;top:12px;display:flex;align-items:center;gap:6px;z-index:3}
.hp-top .langbtn{flex:none}
.hp-pill{height:40px;display:flex;align-items:center;gap:5px;padding:0 11px;border-radius:20px;background:#fff;box-shadow:var(--sh1);font-weight:900;font-size:15px;flex:none}
.hp-pill .ico{width:22px;height:22px}
.hp-lv{flex:1 1 auto;min-width:0;gap:7px}
.hp-lv b{color:var(--o600)}
.hp-mbar{flex:1;min-width:24px;height:8px;border-radius:4px;background:var(--o100);overflow:hidden}.hp-mbar i{display:block;height:100%;background:var(--o500);border-radius:4px}
.hp-goal{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none;box-shadow:var(--sh1)}
.hp-goal>span{width:31px;height:31px;border-radius:50%;background:#fff;display:grid;place-items:center}.hp-goal .ico{width:20px;height:20px}
.hp-roomrow{position:absolute;left:0;right:0;top:62px;display:flex;justify-content:center;align-items:center;gap:8px;z-index:3;pointer-events:none}
.hp-roomrow>*{pointer-events:auto}
.hp-room{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.92);border-radius:16px;padding:5px 14px;box-shadow:var(--sh1);max-width:72%}
.hp-rn{font-weight:900;font-size:15px;color:var(--o600);line-height:1.2}.hp-ru{font-size:12px;font-weight:800;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.hp-chev{width:36px;height:36px;border-radius:50%;background:#fff;box-shadow:var(--sh1);display:grid;place-items:center;transform:rotate(90deg)}.hp-chev.nx{transform:rotate(-90deg)}.hp-chev .ico,.hp-chev svg{width:18px;height:18px}
.hp-card{position:absolute;left:14px;right:14px;bottom:96px;z-index:3;background:#fff;border-radius:24px;padding:14px 16px 16px;box-shadow:var(--sh2)}
.hp-card .btn{height:50px}
.hp-sk{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;flex:none}.hp-sk .ico{width:18px;height:18px}
.hp-ib{width:34px;height:34px;border-radius:12px;background:var(--o50);display:grid;place-items:center;color:var(--o600);font-weight:900}.hp-ib svg{width:18px;height:18px}
.hpback{display:flex;align-items:center;gap:8px;height:40px;padding:0 14px;border-radius:20px;background:var(--o500);color:#fff;font-weight:900;box-shadow:var(--sh1)}
.hpback .ico{width:20px;height:20px}
@media(max-height:700px){.hp-card .h3{font-size:15px}.hp-card{padding:10px 14px 12px}.hp-card .btn{height:44px}}
`;document.head.appendChild(st)})();

/* Neko's house has its own short tour: the 7-step list tour points at cards that are not on this screen */
const HP_TOUR=[
 {sel:null,mood:'happy',text:"Hi, I'm Neko! Welcome to my house. Every room is one unit, and every paw mat is one lesson."},
 {sel:'#hpcard',mood:'idle',pad:6,text:'Your next lesson is here. Tap Continue, or tap a glowing paw mat in the room.'},
 {sel:'#hptop',mood:'playful',pad:6,text:"Your fish, your Paw Trail and today's goal sit up here. Drag the house to look around."},
 {get sel(){return typeof petMode==='function'&&petMode()?'#tab-pet':'#tab-community'},mood:'happy',pad:6,get text(){return typeof petMode==='function'&&petMode()?'Play and talk with me here. Your profile and stats are in the last tab. Have fun!':'Chat with friends here. Your profile and stats are in the last tab. Have fun!'}}
];
