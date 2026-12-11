/* ===== Alpha 1: Cat Section. Settings › Change mode switches the first tab between Community and Neko's 3D room ===== */
/* the 3D room lives in cat/catroom.js (built from tools/catroom); this part is the app side: buttons, talking and pronunciation */
const PET_JS=new URL('cat/catroom.js',document.baseURI).href;
const petMode=()=>S.mode==='cat';
TB.pet=svg('0 0 40 40',`<path d="M7 33c0-9 5-15 13-15s13 6 13 15Z" fill="currentColor" opacity=".55"/><path d="M8 19c0-7 4-11 12-11s12 4 12 11-5 8-12 8-12-1-12-8Z" fill="currentColor"/><path d="M9 14L8 4l8 5M31 14l1-10-8 5" fill="currentColor"/><circle cx="15.5" cy="18" r="1.8" fill="#fff"/><circle cx="24.5" cy="18" r="1.8" fill="#fff"/>`);
Object.assign(IC,{
 feather:()=>svg('0 0 40 40',`<path d="M31 5C19 6 10 15 9 27l4-1c1-8 7-15 15-18-7 5-11 11-13 19l3 1c3-9 9-15 15-18Z" fill="#fff"/><path d="M9 27l-3 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
 bowl:()=>svg('0 0 40 40',`<path d="M4 19h32c0 8-7 14-16 14S4 27 4 19Z" fill="#fff"/><path d="M11 17c1-4 4-6 7-6M17 16c2-3 5-4 8-3M24 16c1-2 4-3 6-2" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>`),
 lips:()=>svg('0 0 40 40',`<path d="M5 20c4-6 9-8 15-5 6-3 11-1 15 5-4 7-9 10-15 10S9 27 5 20Z" fill="#fff"/><path d="M8 20h24" stroke="#F07A1F" stroke-width="2.5" stroke-linecap="round" opacity=".45"/>`),
 micw:()=>svg('0 0 40 40',`<rect x="14" y="4" width="12" height="21" rx="6" fill="#fff"/><path d="M8.5 19a11.5 11.5 0 0 0 23 0" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M20 31v5" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`),
 kbd:()=>svg('0 0 40 40',`<rect x="4" y="10" width="32" height="20" rx="5" fill="#fff"/><g fill="#F07A1F" opacity=".6"><rect x="8" y="14" width="4" height="4" rx="1"/><rect x="14" y="14" width="4" height="4" rx="1"/><rect x="20" y="14" width="4" height="4" rx="1"/><rect x="26" y="14" width="4" height="4" rx="1"/><rect x="11" y="22" width="18" height="4" rx="1.5"/></g>`),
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
.pr-top{position:absolute;left:14px;right:14px;top:14px;display:flex;align-items:center;gap:8px;z-index:3;pointer-events:none}
.pr-top>*{pointer-events:auto}
.pr-title{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:18px;padding:8px 12px 8px 8px;box-shadow:0 6px 18px rgba(154,66,18,.12)}
.pr-title .pav{width:34px;height:34px;border-radius:12px;background:linear-gradient(160deg,#FFB36B,#F07A1F);display:grid;place-items:center;color:#fff}
.pr-title .pav .ico{width:24px;height:24px}
.pr-title b{display:block;font-size:15px;font-weight:900;line-height:1.1}
.pr-hearts{display:flex;gap:2px;margin-top:2px}
.pr-hearts i{width:13px;height:12px;display:block;background:#F1D9D2;clip-path:path('M6.5 11.5C3 9 0 6.8 0 3.8 0 1.6 1.6 0 3.5 0c1.3 0 2.4.7 3 1.7C7.1.7 8.2 0 9.5 0 11.4 0 13 1.6 13 3.8c0 3-3 5.2-6.5 7.7Z')}
.pr-hearts i.on{background:#FF5C8A}
.pr-hearts i.pop{animation:popsq .6s}
.pr-pill{display:flex;align-items:center;gap:6px;height:40px;padding:0 12px 0 8px;border-radius:14px;background:rgba(255,255,255,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font-weight:900;font-size:12px;box-shadow:0 6px 18px rgba(154,66,18,.12)}
.pr-pill .flag{width:24px;height:17px}
.pr-help{width:40px;height:40px;border-radius:14px;background:rgba(255,255,255,.86);display:grid;place-items:center;font-weight:900;font-size:18px;color:var(--o600);box-shadow:0 6px 18px rgba(154,66,18,.12)}
.pr-bubbles{position:absolute;left:16px;right:16px;top:74px;display:flex;flex-direction:column;gap:8px;z-index:3;pointer-events:none}
.pr-bub{max-width:86%;padding:10px 14px;border-radius:20px;font-weight:800;font-size:14.5px;line-height:1.35;box-shadow:0 8px 22px rgba(154,66,18,.14);animation:prin .35s cubic-bezier(.34,1.56,.64,1);pointer-events:auto}
.pr-bub.neko{background:#fff;color:var(--ink);align-self:flex-start;border-bottom-left-radius:6px}
.pr-bub.neko::before{content:'Neko';display:block;font-size:10.5px;font-weight:900;color:var(--o500);letter-spacing:.4px;text-transform:uppercase;margin-bottom:2px}
.pr-bub.me{background:linear-gradient(160deg,#FF9F59,#F07A1F);color:#fff;align-self:flex-end;border-bottom-right-radius:6px}
.pr-bub.me.live{opacity:.85}
.pr-bub.out{animation:prout .3s ease-in forwards}
@keyframes prin{from{transform:translateY(8px) scale(.9);opacity:0}to{transform:none;opacity:1}}
@keyframes prout{to{transform:translateY(-6px) scale(.96);opacity:0}}
.pr-dock{position:absolute;left:12px;right:12px;bottom:98px;display:flex;align-items:flex-end;justify-content:space-around;z-index:3;pointer-events:none}
.pr-dock>*{pointer-events:auto}
.pr-act{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11.5px;font-weight:900;color:var(--ink);width:66px}
.pr-act .bub{width:54px;height:54px;border-radius:19px;display:grid;place-items:center;background:linear-gradient(160deg,var(--c1),var(--c2));box-shadow:0 6px 0 var(--c3),0 10px 20px rgba(0,0,0,.12);transition:transform .15s,box-shadow .15s}
.pr-act .bub .ico{width:28px;height:28px}
.pr-act:active .bub,.pr-act.on .bub{transform:translateY(4px);box-shadow:0 2px 0 var(--c3),0 6px 14px rgba(0,0,0,.1)}
.pr-act.on span:last-child{color:var(--o600)}
.night .pr-act,.night .pr-talk span{color:#fff}
.pr-talk{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:900;color:var(--ink);width:96px;touch-action:none;user-select:none;-webkit-user-select:none}
.pr-talk .big{position:relative;width:78px;height:78px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(160deg,#FF8FB1,#F2545B);box-shadow:0 7px 0 #C93A48,0 14px 26px rgba(242,84,91,.35);transition:transform .15s,box-shadow .15s}
.pr-talk .big .ico{width:36px;height:36px}
.pr-talk.rec .big{transform:translateY(5px) scale(1.04);box-shadow:0 2px 0 #C93A48,0 8px 20px rgba(242,84,91,.4)}
.pr-talk.rec .big::before,.pr-talk.rec .big::after{content:'';position:absolute;inset:-8px;border-radius:50%;border:4px solid rgba(242,84,91,.45);animation:prring 1.2s ease-out infinite}
.pr-talk.rec .big::after{animation-delay:.6s}
.pr-talk.busy .big{background:linear-gradient(160deg,#C9B6FF,#9B7BF7);box-shadow:0 7px 0 #7458D6,0 14px 26px rgba(155,123,247,.35)}
@keyframes prring{from{transform:scale(.9);opacity:1}to{transform:scale(1.45);opacity:0}}
.pr-dots{display:inline-flex;gap:3px}.pr-dots i{width:5px;height:5px;border-radius:50%;background:currentColor;animation:prdot 1s infinite}.pr-dots i:nth-child(2){animation-delay:.15s}.pr-dots i:nth-child(3){animation-delay:.3s}
@keyframes prdot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
.pr-hint{position:absolute;left:50%;bottom:190px;transform:translateX(-50%);z-index:3;background:rgba(58,42,32,.82);color:#fff;font-weight:800;font-size:12.5px;border-radius:999px;padding:8px 14px;white-space:nowrap;pointer-events:none;animation:prin .4s}
.pr-panel{position:absolute;left:10px;right:10px;bottom:90px;z-index:5;background:#fff;border-radius:28px;box-shadow:0 18px 50px rgba(80,40,20,.28);padding:16px 16px 18px;max-height:calc(100% - 120px);overflow-y:auto;animation:prup .4s cubic-bezier(.16,1,.3,1)}
@keyframes prup{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}
.pr-panel .x{position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:12px;background:var(--sand);display:grid;place-items:center;font-weight:900;color:var(--ink2)}
.pr-tag{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(160deg,#C9B6FF,#9B7BF7);color:#fff;font-weight:900;font-size:11px;border-radius:999px;padding:4px 10px 4px 6px;letter-spacing:.3px}
.pr-tag .flag{width:20px;height:14px;border-radius:4px}
.pr-target{margin-top:12px;background:linear-gradient(160deg,#FFF7EE,#FFEBDD);border-radius:20px;padding:14px}
.pr-words{display:flex;flex-wrap:wrap;gap:6px;font-size:21px;font-weight:900;line-height:1.3}
.pr-words.rtl{direction:rtl}
.pr-w{padding:2px 8px;border-radius:10px;background:rgba(255,255,255,.75);transition:background .3s,color .3s}
.pr-w.ok{background:#DDF7E8;color:#16924F}
.pr-w.bad{background:#FFE1E3;color:#D93A44;text-decoration:underline wavy rgba(217,58,68,.5);text-underline-offset:5px;cursor:pointer}
.pr-w.bad::after{content:' ›';font-size:.75em}
.pr-rom{margin-top:6px;font-size:13px;font-weight:800;color:var(--ink2)}
.pr-mean{margin-top:4px;font-size:13px;font-weight:800;color:var(--mute)}
.pr-row{display:flex;gap:8px;margin-top:12px;align-items:center}
.pr-sbtn{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;height:42px;border-radius:14px;background:var(--o50);color:var(--o600);font-weight:900;font-size:13px}
.pr-sbtn .ico{width:20px;height:20px}
.pr-sbtn.spk .ico svg path{fill:var(--o500);stroke:var(--o500)}
.pr-rec{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:56px;margin-top:14px;border-radius:18px;font-weight:900;font-size:16px;color:#fff;background:linear-gradient(160deg,#FF8FB1,#F2545B);box-shadow:0 5px 0 #C93A48}
.pr-rec .ico{width:26px;height:26px}
.pr-rec.rec{background:linear-gradient(160deg,#F2545B,#C93A48);animation:prpulse 1s infinite}
@keyframes prpulse{50%{transform:scale(1.02)}}
.pr-heard{margin-top:12px;font-size:13px;font-weight:800;color:var(--ink2)}
.pr-heard b{color:var(--ink)}
.pr-score{display:flex;align-items:center;gap:10px;margin-top:12px}
.pr-score .ring{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:15px;color:#fff;flex:none}
.pr-score .stars{font-size:18px;letter-spacing:2px}
.pr-teach{margin-top:12px;border:2px dashed #FFC2C6;border-radius:20px;padding:12px 14px;background:#FFF8F8}
.pr-teach .tw{font-size:26px;font-weight:900;color:#D93A44}
.pr-syl{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.pr-syl span{background:#fff;border-radius:10px;padding:4px 10px;font-weight:900;font-size:16px;box-shadow:0 2px 0 #FFD0D4}
.pr-syl span.hot{background:#F2545B;color:#fff;box-shadow:0 2px 0 #C93A48;transform:translateY(-2px)}
.pr-tip{margin-top:8px;font-size:13px;font-weight:800;color:var(--ink2);line-height:1.4}
.pr-type{position:absolute;left:12px;right:12px;bottom:186px;z-index:4;display:flex;gap:8px;background:#fff;border-radius:18px;padding:6px;box-shadow:0 10px 30px rgba(80,40,20,.2);animation:prup .3s}
.pr-type input{flex:1;border:0;outline:0;font-weight:800;font-size:15px;padding:0 10px;background:transparent;min-width:0}
.modegrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.modecard{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 10px;border-radius:22px;background:var(--sand);border:3px solid transparent;text-align:center;transition:transform .15s}
.modecard:active{transform:scale(.97)}
.modecard.on{border-color:var(--o500);background:var(--o50)}
.modecard .mart{width:64px;height:64px;border-radius:22px;display:grid;place-items:center;color:#fff;background:linear-gradient(160deg,#7FD1C1,#19B5A5);box-shadow:0 5px 0 #12897C}
.modecard .mart svg{width:38px;height:38px}
.modecard.cat .mart{background:linear-gradient(160deg,#FFB36B,#F07A1F);box-shadow:0 5px 0 #C25A10}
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
   <button class="pr-pill" id="prlang" aria-label="Language you talk in">${petFlag(tl.k)}<span class="noi18n">${esc(tl.name)}</span></button>
   <button class="pr-help" id="prhelp" aria-label="What can I do here?">?</button></div>
  <div class="pr-bubbles" id="prbub" aria-live="polite"></div>
  <div class="pr-dock">
   <button class="pr-act" id="prfeed" style="--c1:#FFB36B;--c2:#F07A1F;--c3:#C25A10"><span class="bub">${ic('bowl')}</span><span>Feed</span></button>
   <button class="pr-act" id="prplay" style="--c1:#8FD3FF;--c2:#3BA8F5;--c3:#1F7FC4"><span class="bub">${ic('feather')}</span><span>Play</span></button>
   <button class="pr-talk" id="prtalk" aria-label="Hold to talk to Neko"><span class="big">${ic('micw')}</span><span id="prtalkl">Hold to talk</span></button>
   <button class="pr-act" id="prsay" style="--c1:#C9B6FF;--c2:#9B7BF7;--c3:#7458D6"><span class="bub">${ic('lips')}</span><span>Speak</span></button>
   <button class="pr-act" id="prtype" style="--c1:#7FE0B0;--c2:#34C77B;--c3:#22955A"><span class="bub">${ic('kbd')}</span><span>Type</span></button>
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
  try{PET.room=mod.mountCatRoom(stage,{coat,sound:S.sound!==false,onEvent,pad:{top:.13,bottom:.25},zoom:.94})}
  catch(e){console.warn(e);petNoGL(stage);return}
  if(!S.petHello){S.petHello=1;save();setTimeout(()=>petHint('Tap Neko, the sofa, the books, the radio or the wool basket!',4200),900);setTimeout(()=>petSay(petLine('hello'),{voice:false}),1800)}
 }).catch(e=>{console.warn(e);window.__petMod=null;petNoGL(stage)});
 $('#prfeed',d).onclick=()=>{Sound.tap();if(!PET.room)return;PET.room.feed();petJoyUp(1)};
 $('#prplay',d).onclick=()=>{Sound.tap();if(!PET.room)return;PET.room.setPlay();const on=PET.room.playing;$('#prplay',d).classList.toggle('on',on);if(on)petHint('Move your finger to wave the feather',2600)};
 $('#prsay',d).onclick=()=>{Sound.tap();pronPanel()};
 $('#prtype',d).onclick=()=>{Sound.tap();petTypeBox()};
 $('#prhelp',d).onclick=()=>{Sound.tap();petHelp()};
 $('#prlang',d).onclick=()=>{Sound.tap();S.petTalk=S.petTalk==='learn'?'ui':'learn';if(uiL()===L())S.petTalk='ui';save();const tl=petTalkLang();$('#prlang',d).innerHTML=`${petFlag(tl.k)}<span class="noi18n">${esc(tl.name)}</span>`;toast(`${petFlag(tl.k)} Talk to Neko in ${esc(tl.name)}`)};
 petBindTalk($('#prtalk',d));
 // stop listening and speaking when you leave the room
 const iv=setInterval(()=>{if(!d.isConnected){clearInterval(iv);petStopAll()}},500);
}
function petNoGL(stage){stage.innerHTML=`<div class="pr-load"><div class="lc" id="prlc2"></div><span>Neko's 3D room needs WebGL.</span><span class="small muted b" style="max-width:260px;text-align:center">Try another browser, or turn on hardware acceleration.</span></div>`;try{catIn($('#prlc2',stage),{state:'confused',wander:false})}catch(e){}}
function petStopAll(){try{PET&&PET.rec&&PET.rec.abort()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(PET)PET.room=null}
function petHint(text,ms=2600){const r=$('#petroom');if(!r)return;$$('.pr-hint',r).forEach(x=>x.remove());const h=document.createElement('div');h.className='pr-hint';h.textContent=text;r.appendChild(h);i18nRefresh&&i18nRefresh();setTimeout(()=>h.remove(),ms)}
function petHelp(){const v=sheet(`<h2 class="h2">Neko's room</h2><div class="col mt12 small b" style="line-height:1.5">
 <div>🐾 <b>Tap Neko</b> to hear a meow. Rub Neko to pet.</div>
 <div>🛋️ <b>Tap the sofa, table or books.</b> Neko jumps there, step by step.</div>
 <div>📻 <b>Tap the radio</b> for music. 🧶 <b>Tap the wool basket</b> to roll a ball.</div>
 <div>🪟 Tap the window to change day and night. Neko's eyes follow your finger.</div>
 <div>🎙️ <b>Hold to talk</b>: ask Neko anything. 👄 <b>Speak</b>: practise saying sentences.</div></div>
 <button class="btn block mt16" id="ok">Got it</button>`);$('#ok',v).onclick=()=>v.close()}

/* events from the 3D room */
function petOnEvent(t,x){
 if(t==='fed'){petJoyUp(1);setTimeout(()=>petSay(petLine('fed'),{voice:false}),300)}
 else if(t==='pet'){petJoyUp(1)}
 else if(t==='caught'){if(Math.random()<.4)petJoyUp(1)}
 else if(t==='radio'&&x){petSay(petLine('music'),{voice:false})}
 else if(t==='clock'){const d=x||new Date();petSay(`It's ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}. ${d.getHours()>=22||d.getHours()<6?'Time for a cat nap?':'Time to learn something new!'}`,{voice:false})}
 else if(t==='sky'){petSay(x==='night'?'Good night, stars! ✨':x==='evening'?'What a pretty sunset.':'Good morning, sunshine!',{voice:false})}
}
const PET_LINES={
 greet:{en:"Hi there! I'm Neko. How are you today?",ja:'やあ！ネコだよ。今日は元気？',zh:'你好呀！我是 Neko。今天过得好吗？',es:'¡Hola! Soy Neko. ¿Cómo estás hoy?',fr:'Coucou ! Je suis Neko. Ça va aujourd’hui ?',de:'Hallo! Ich bin Neko. Wie geht es dir heute?',ar:'أهلًا! أنا نيكو. كيف حالك اليوم؟'},
 hello:{en:"Hi! I'm Neko. Hold the red button and talk to me!",ja:'やあ！ネコだよ。赤いボタンを押したまま話しかけてね！',zh:'嗨！我是 Neko。按住红色按钮跟我说话吧！',es:'¡Hola! Soy Neko. ¡Mantén el botón rojo y háblame!',fr:'Coucou ! Je suis Neko. Garde le bouton rouge appuyé et parle-moi !',de:'Hallo! Ich bin Neko. Halte den roten Knopf und sprich mit mir!',ar:'مرحبًا! أنا نيكو. اضغط مطولًا على الزر الأحمر وتحدث معي!'},
 fed:{en:'Yum! Thank you, that was delicious!',ja:'おいしい！ありがとう！',zh:'好吃！谢谢你！',es:'¡Qué rico! ¡Gracias!',fr:'Miam ! Merci, c’était délicieux !',de:'Lecker! Danke schön!',ar:'لذيذ! شكرًا لك!'},
 music:{en:'Ooh, I love this song!',ja:'この曲、大好き！',zh:'哇，我喜欢这首歌！',es:'¡Me encanta esta canción!',fr:'J’adore cette chanson !',de:'Ich liebe dieses Lied!',ar:'أحب هذه الأغنية!'},
 deaf:{en:"Mew? I didn't catch that. Try again?",ja:'にゃ？よく聞こえなかった。もう一回いい？',zh:'喵？我没听清，再说一次？',es:'¿Miau? No te oí bien. ¿Otra vez?',fr:'Miaou ? Je n’ai pas bien entendu. Encore ?',de:'Miau? Das habe ich nicht verstanden. Nochmal?',ar:'مياو؟ لم أسمع جيدًا. مرة أخرى؟'},
 hold:{en:'Hold the button while you talk.',ja:'話す間、ボタンを押したままにしてね。',zh:'说话时请一直按住按钮。',es:'Mantén pulsado mientras hablas.',fr:'Garde le bouton appuyé pendant que tu parles.',de:'Halte den Knopf gedrückt, während du sprichst.',ar:'اضغط مطولًا على الزر أثناء الكلام.'},
 nomic:{en:"I can't hear you. Please allow the microphone.",ja:'聞こえないよ。マイクを許可してね。',zh:'我听不到你。请允许使用麦克风。',es:'No te oigo. Permite el micrófono, por favor.',fr:'Je ne t’entends pas. Autorise le micro, s’il te plaît.',de:'Ich höre dich nicht. Bitte erlaube das Mikrofon.',ar:'لا أسمعك. اسمح باستخدام الميكروفون من فضلك.'},
 generic:{en:"Mrrow! I'm listening. Tell me more!",ja:'にゃー！聞いてるよ。もっと教えて！',zh:'喵～我在听，多说一点吧！',es:'¡Miau! Te escucho. ¡Cuéntame más!',fr:'Miaou ! Je t’écoute. Raconte-moi !',de:'Miau! Ich höre zu. Erzähl mir mehr!',ar:'مياو! أنا أستمع. أخبرني المزيد!'},
 how:{en:"I'm purr-fect, thanks! How about you?",ja:'元気だよ、ありがとう！きみは？',zh:'我很好，谢谢！你呢？',es:'¡Estoy genial, gracias! ¿Y tú?',fr:'Je vais super bien, merci ! Et toi ?',de:'Mir geht es super, danke! Und dir?',ar:'أنا بخير، شكرًا! وأنت؟'},
 name:{en:"I'm Neko, your study cat!",ja:'ぼくはネコ、きみの勉強ネコだよ！',zh:'我是 Neko，你的学习小猫！',es:'¡Soy Neko, tu gato de estudio!',fr:'Je suis Neko, ton chat d’étude !',de:'Ich bin Neko, deine Lernkatze!',ar:'أنا نيكو، قطتك للدراسة!'},
 offline:{en:"My thinking cap is off right now, but I'm happy you're here!",ja:'今は考えるぼうしがお休み中。でも来てくれてうれしい！',zh:'我现在有点迷糊，不过你来了我很开心！',es:'Ahora mismo estoy medio dormido, ¡pero me alegra verte!',fr:'Je suis un peu endormi, mais je suis content que tu sois là !',de:'Ich bin gerade etwas verschlafen, aber schön, dass du da bist!',ar:'أنا نعسان قليلًا الآن، لكنني سعيد بوجودك!'}
};
function petLine(k,lg){lg=lg||petTalkLang().k;const t=PET_LINES[k]||PET_LINES.generic;return t[lg]||t.en}

/* speech bubbles, typed out, and Neko's voice (higher pitch, mouth moves while speaking) */
function petBubble(who,text,{live=false,id}={}){const box=$('#prbub');if(!box)return null;
 let b=id&&$('#'+id,box);if(!b){b=document.createElement('div');b.className=`pr-bub ${who} noi18n`;if(id)b.id=id;box.appendChild(b)}
 b.classList.toggle('live',live);b.textContent=text;
 const all=$$('.pr-bub:not(.out)',box);while(all.length>3){const o=all.shift();o.classList.add('out');setTimeout(()=>o.remove(),300)}
 clearTimeout(b._h);if(!live)b._h=setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),300)},who==='neko'?Math.max(6000,text.length*90):7000);
 return b}
function petSay(text,{voice=true,code}={}){if(!text)return;const b=petBubble('neko','');if(!b)return;let i=0;const step=()=>{if(!b.isConnected)return;i=Math.min(text.length,i+2);b.textContent=text.slice(0,i);if(i<text.length)setTimeout(step,22)};step();
 if(voice)petVoice(text,code||petTalkLang().code);else if(PET&&PET.room){PET.room.meow('short')}}
function petVoice(text,code){const room=PET&&PET.room;const clean=String(text).replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu,'');
 const fake=()=>{if(!room)return;room.setTalking(true);setTimeout(()=>room.setTalking(false),Math.min(9000,800+clean.length*55))};
 if(S.sound===false||!('speechSynthesis' in window)){fake();return}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(clean);u.lang=code;u.pitch=1.65;u.rate=1.03;
  const vs=speechSynthesis.getVoices(),lg=code.slice(0,2).toLowerCase();const v=vs.find(x=>x.lang&&x.lang.toLowerCase().replace('_','-')===code.toLowerCase())||vs.find(x=>x.lang&&x.lang.toLowerCase().startsWith(lg));if(v)u.voice=v;
  let started=false;u.onstart=()=>{started=true;room&&room.setTalking(true)};u.onend=u.onerror=()=>{room&&room.setTalking(false)};
  speechSynthesis.speak(u);setTimeout(()=>{if(!started)fake()},700)}catch(e){fake()}}

/* the microphone: browser speech-to-text where it exists; a short recording for the AI server otherwise */
const PET_SR=typeof window!=='undefined'&&(window.SpeechRecognition||window.webkitSpeechRecognition);
function petListen(lang,onInterim){if(!PET_SR)return null;let r;try{r=new PET_SR()}catch(e){return null}
 r.lang=lang;r.interimResults=true;r.continuous=true;r.maxAlternatives=5;
 const fin=[],alts=[];let interim='',err='',done;const p=new Promise(res=>done=res);
 r.onresult=e=>{interim='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){fin.push(x[0].transcript);alts.push([...x].map(a=>a.transcript))}else interim+=x[0].transcript}onInterim&&onInterim((fin.join(' ')+' '+interim).trim())};
 r.onerror=e=>{err=e.error||'error'};r.onend=()=>done({text:(fin.join(' ')+' '+interim).trim(),alts,err});
 try{r.start()}catch(e){return null}
 return {stop(){try{r.stop()}catch(e){}setTimeout(()=>done({text:(fin.join(' ')+' '+interim).trim(),alts,err:err||'timeout'}),2500);return p},abort(){try{r.abort()}catch(e){}}}}
async function petRecorder(){if(!navigator.mediaDevices||!window.MediaRecorder)return null;
 const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st);const ch=[];mr.ondataavailable=e=>e.data&&e.data.size&&ch.push(e.data);mr.start();
 return {stop:()=>new Promise(res=>{mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());const blob=new Blob(ch,{type:mr.mimeType||'audio/webm'});const fr=new FileReader();fr.onload=()=>res({data:String(fr.result).split(',')[1]||'',mime:(blob.type||'audio/webm').split(';')[0]});fr.onerror=()=>res(null);fr.readAsDataURL(blob)};try{mr.stop()}catch(e){res(null)}}),abort(){try{mr.stop()}catch(e){}st.getTracks().forEach(t=>t.stop())}}}
/* does the AI server understand voice clips (Alpha 1 server)? asked once */
let PET_CAN=null;
function petCan(){if(PET_CAN)return PET_CAN;if(!AI11_URL)return(PET_CAN=Promise.resolve({audio:false,ai:!!AI11.fn}));
 return(PET_CAN=fetch(AI11_URL,{method:'GET'}).then(r=>r.json()).then(j=>({audio:!!(j&&j.audio&&j.key),ai:!!(j&&j.key)})).catch(()=>({audio:false,ai:false})))}
async function petAI(prompt,{kind='cat',audio=null}={}){
 if(!audio&&AI11.fn&&!AI11.off){const r=await AI11.fn(prompt,{modelTier:'quick',cache:false});return r.text}
 if(!AI11_URL)throw new Error('no AI');
 const r=await fetch(AI11_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(audio?{prompt,kind,audio}:{prompt,kind})});
 if(!r.ok)throw new Error('proxy '+r.status);return (await r.json()).text}
function petJSON(t){t=String(t||'');const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<=a)return null;try{return JSON.parse(t.slice(a,b+1))}catch(e){return null}}

/* push to talk */
function petBindTalk(btn){if(!btn)return;let st=null;
 const lab=s=>{const l=$('#prtalkl');if(l)l.textContent=s;i18nRefresh&&i18nRefresh()};
 const start=async e=>{e.preventDefault();if(st||PET.busy)return;try{btn.setPointerCapture(e.pointerId)}catch(x){}
  st={t0:Date.now(),up:false};btn.classList.add('rec');lab('Listening…');try{speechSynthesis.cancel()}catch(x){}
  PET.room&&PET.room.setListening(true);Sound.t&&Sound.t(880,.06,'sine',.05);
  const tl=petTalkLang(),can=await petCan();st.tl=tl;
  st.sr=petListen(tl.code,txt=>{if(txt)petBubble('me',txt,{live:true,id:'prlive'})});PET.rec=st.sr;
  if(!st.sr&&can.audio){try{st.mr=await petRecorder()}catch(x){st.nomic=true}}
  if(!st.sr&&!st.mr&&!st.nomic){st.none=true}
  if(st.up)end()};
 const end=async()=>{if(!st)return;if(!st.sr&&!st.mr&&!st.none&&!st.nomic){st.up=true;return}
  const s=st;st=null;btn.classList.remove('rec');PET.room&&PET.room.setListening(false);
  if(s.none){lab('Hold to talk');petBubble('neko',"This browser can't hear voices yet. Tap Type to write to me!");return}
  if(s.nomic){lab('Hold to talk');petSay(petLine('nomic',s.tl.k),{voice:false});return}
  if(Date.now()-s.t0<450){s.sr&&s.sr.abort();s.mr&&s.mr.abort();lab('Hold to talk');petHint(petLine('hold'),2000);const lv=$('#prlive');lv&&lv.remove();return}
  btn.classList.add('busy');lab('Neko is thinking…');
  let said='',audio=null;
  if(s.sr){const r=await s.sr.stop();said=r.text;if(r.err==='not-allowed'||r.err==='service-not-allowed'){btn.classList.remove('busy');lab('Hold to talk');petSay(petLine('nomic',s.tl.k),{voice:false});const lv=$('#prlive');lv&&lv.remove();return}}
  if(s.mr)audio=await s.mr.stop();
  const lv=$('#prlive');if(lv)lv.removeAttribute('id');
  if(!said&&!audio){btn.classList.remove('busy');lab('Hold to talk');lv&&lv.remove();PET.room&&PET.room.react('think');petSay(petLine('deaf',s.tl.k));return}
  if(said)petBubble('me',said);
  await petReply(said,s.tl,audio);btn.classList.remove('busy');lab('Hold to talk')};
 btn.addEventListener('pointerdown',start);
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>btn.addEventListener(ev,()=>{if(st)end()}));
 btn.addEventListener('contextmenu',e=>e.preventDefault())}
function petTypeBox(){const r=$('#petroom');if(!r)return;let b=$('.pr-type',r);if(b){b.remove();return}
 b=document.createElement('form');b.className='pr-type';b.innerHTML=`<input id="prin" maxlength="300" placeholder="Say something to Neko…" autocomplete="off" aria-label="Message to Neko"><button class="btn sm" type="submit">Send</button>`;r.appendChild(b);i18nRefresh&&i18nRefresh();
 const inp=$('#prin',b);inp.focus();b.onsubmit=async e=>{e.preventDefault();const t=inp.value.trim();if(!t||PET.busy)return;inp.value='';petBubble('me',t);await petReply(t,petTalkLang(),null)}}

function petState(){const r=PET&&PET.room;if(!r)return 'Neko is in the room.';const where={box:'in your cardboard box',sofa:'on the sofa',table:'on the table',books:'on top of the books',floor:'on the floor'}[r.spot]||'in the room';
 return `Neko is ${where}. ${r.radioOn?'The radio is playing music. ':''}It is ${r.sky==='night'?'night':r.sky==='evening'?'evening':'daytime'} (${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}). Mood hearts: ${petJoy()}/5.`}
function petPrompt(said,tl,withAudio){const hist=PET.chat.slice(-10).map(m=>(m.me?'Learner':'Neko')+': '+m.t).join('\n')||'(this is the first message)';
 const course=LG().name,lv=S.level||'A1',me=myName();
 return `CHARACTER: You are Neko, the pet cat of ${me}, a learner in Polyneco, a language-learning app. You live in a cozy room with a sofa, books, a radio and a wool basket. You are warm, cheerful, playful and kind, with a little cat charm (now and then a soft "nya" or a purr), and you love chatting.
RULES:
- Be a friendly, natural friend from the very first message. Greet them warmly if they greet you.
- Answer every question properly and correctly: facts, maths, homework, language questions, advice. Keep it simple and clear.
- Your reply is spoken aloud: 1 to 3 short sentences, plain text only. No lists, no markdown, no emoji, no links.
- Reply in ${tl.name}${tl.k===L()?`. The learner is practising ${course} at level ${lv}: use words they can follow and speak a little slowly`:''}.
- ${me} studies ${course}. If they ask how to say something, give it in ${course} with a simple sound-alike pronunciation.
- Stay kind and safe for all ages. You are Neko the cat: never say you are an AI, a bot or a model.
ROOM NOW: ${petState()}
CHAT SO FAR:
${hist}
${withAudio?`The learner's new voice message is attached as audio. First write down exactly what they said.
Answer with JSON only: {"heard":"<what they said>","reply":"<what Neko says>"}`:`Learner: ${said}
Answer with JSON only: {"reply":"<what Neko says>"}`}`}
async function petReply(said,tl,audio){PET.busy=true;PET.room&&PET.room.react('think');
 const typing=petBubble('neko','…',{live:true});if(typing)typing.innerHTML='<span class="pr-dots"><i></i><i></i><i></i></span>';
 let reply='';
 try{const t=await Promise.race([petAI(petPrompt(said,tl,!!audio),{kind:'cat',audio}),new Promise((_,j)=>setTimeout(()=>j(new Error('slow')),15000))]);
  const o=petJSON(t);if(o&&audio&&o.heard){said=String(o.heard).slice(0,300);petBubble('me',said)}
  reply=o&&typeof o.reply==='string'?o.reply.trim():String(t||'').replace(/^[\s"{]+|[\s"}]+$/g,'').slice(0,400)}
 catch(e){reply=petLocal(said,tl)}
 typing&&typing.remove();
 if(!reply)reply=petLocal(said,tl);
 if(said)PET.chat.push({me:1,t:said});PET.chat.push({t:reply});if(PET.chat.length>30)PET.chat.splice(0,PET.chat.length-30);
 S.petTalks=(S.petTalks||0)+1;if(S.petTalks%3===1)petJoyUp(1);else save();
 petSay(reply,{code:tl.code});PET.busy=false}
/* tiny built-in replies for when there is no AI */
function petLocal(said,tl){const s=String(said||'').toLowerCase(),k=tl.k;
 if(!s)return petLine('deaf',k);
 if(/\b(hi|hello|hey|hola|bonjour|salut|hallo)\b|こんにちは|やあ|你好|مرحب|السلام/.test(s))return petLine('greet',k);
 if(/how are you|cómo estás|ça va|wie geht|元気|你好吗|كيف حالك/.test(s))return petLine('how',k);
 if(/your name|te llamas|t'appelles|heißt du|名前|名字|اسمك/.test(s))return petLine('name',k);
 if(/time|hora|heure|uhr|何時|几点|الساعة/.test(s)){const d=new Date();return `${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`}
 return petLine(AI11_URL||AI11.fn?'generic':'offline',k)}

/* ---------- pronunciation practice ---------- */
const PRON={row:null,last:null};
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
 if(lg==='ja')s=petHira(s).replace(/\s+/g,'');return s.trim()}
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

function pronPanel(){const r=$('#petroom');if(!r)return;$$('.pr-panel',r).forEach(x=>x.remove());const lg=L();
 const row=PRON.row||pronNext();
 const p=document.createElement('div');p.className='pr-panel';r.appendChild(p);
 if(!row){p.innerHTML=`<button class="x" id="px" aria-label="Close">✕</button><h3 class="h3">Speak with Neko</h3><p class="small muted b mt8">Finish a lesson first, then come back to practise its sentences.</p>`;$('#px',p).onclick=()=>p.remove();i18nRefresh&&i18nRefresh();return}
 const draw=()=>{const res=PRON.last,toks=pronTokens(row,lg),rm=sRom(row,lg),mean=sMeanUI(row,lg),ar=lg==='ar',ja=lg==='ja';
  const words=res?res.words:toks.map(x=>({w:x.t,ok:null}));
  p.innerHTML=`<button class="x" id="px" aria-label="Close">✕</button>
   <span class="pr-tag">${flag(lg)}SAY IT LIKE NEKO</span>
   <div class="pr-target"><div class="pr-words ${ar?'rtl':''} ${ja?'ja':''} noi18n" id="pw">${words.map((w,i)=>`<span class="pr-w ${w.ok===true?'ok':w.ok===false?'bad':''}" data-wi="${i}" ${w.ok===false?'role="button" tabindex="0"':''}>${esc(w.w)}</span>`).join('')}</div>
    ${rm?`<div class="pr-rom noi18n">${esc(rm)}</div>`:''}${mean?`<div class="pr-mean noi18n">${esc(mean)}</div>`:''}</div>
   <div class="pr-row"><button class="pr-sbtn spk" id="pl">${ic('speaker')}Listen</button><button class="pr-sbtn" id="ps">${ic('turtle')}Slow</button><button class="pr-sbtn" id="pn">${ic('replay')}New</button></div>
   ${res?`<div class="pr-score"><span class="ring" style="background:${res.score>=80?'var(--green)':res.score>=50?'var(--sun)':'var(--red)'}">${res.score}%</span><div class="grow"><div class="stars">${'★'.repeat(res.score>=90?3:res.score>=60?2:res.score>0?1:0)}${'☆'.repeat(3-(res.score>=90?3:res.score>=60?2:res.score>0?1:0))}</div><div class="small b" style="color:var(--ink2)">${res.score>=80?'Great job! Neko is proud of you.':res.words.some(w=>!w.ok)?'Tap a red word to learn how to say it.':'Try again!'}</div></div></div>
    <div class="pr-heard">You said: <b class="noi18n">${esc(res.heard||'…')}</b>${res.ai?'':' '}</div>${res.cheer?`<div class="pr-tip noi18n">🐾 ${esc(res.cheer)}</div>`:''}${res.pending?`<div class="pr-tip"><span class="pr-dots"><i></i><i></i><i></i></span> Neko is listening closely…</div>`:''}`:''}
   <div id="pteach"></div>
   <button class="pr-rec" id="pr">${ic('micw')}<span>${res?'Try again':'Tap and say it'}</span></button>`;
  i18nRefresh&&i18nRefresh();
  $('#px',p).onclick=()=>{rec&&rec.cancel();p.remove()};
  $('#pl',p).onclick=()=>speak(sPlain(row,lg),LANGS[lg].code);
  $('#ps',p).onclick=()=>pronSlow(sPlain(row,lg),LANGS[lg].code);
  $('#pn',p).onclick=()=>{rec&&rec.cancel();pronNext();pronPanel()};
  $('#pr',p).onclick=()=>rec?rec.finish():startRec();
  $$('.pr-w.bad',p).forEach(b=>b.onclick=()=>pronTeach(+b.dataset.wi));
 };
 let rec=null;
 const startRec=async()=>{const can=await petCan();try{speechSynthesis.cancel()}catch(e){}
  const sr=petListen(LANGS[lg].code,txt=>{const h=$('.pr-heard b',p);if(h)h.textContent=txt});let mr=null;
  if(can.audio){try{mr=await petRecorder()}catch(e){}}
  if(!sr&&!mr){petBubble('neko',"This browser can't check speaking yet. Try Chrome, Edge or Safari.");return}
  PET.room&&PET.room.setListening(true);
  const b=$('#pr',p);b.classList.add('rec');b.innerHTML=`${ic('micw')}<span>Listening… tap when done</span>`;i18nRefresh&&i18nRefresh();
  const auto=setTimeout(()=>rec&&rec.finish(),12000);
  rec={cancel(){clearTimeout(auto);sr&&sr.abort();mr&&mr.abort();rec=null;PET.room&&PET.room.setListening(false)},
   async finish(){clearTimeout(auto);const me=rec;rec=null;PET.room&&PET.room.setListening(false);b.classList.remove('rec');b.innerHTML=`${ic('micw')}<span>Checking…</span>`;
    const r1=sr?await sr.stop():{text:'',alts:[]};const audio=mr?await mr.stop():null;
    if(r1.err==='not-allowed'){petSay(petLine('nomic',uiL()),{voice:false});draw();return}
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
  const t=$('#pteach',p);$$('.pr-w',p).forEach(x=>x.style.outline='');const el=$(`[data-wi="${i}"]`,p);if(el)el.style.outline='3px solid #F2545B';
  t.innerHTML=`<div class="pr-teach"><div class="small b" style="color:#D93A44">How to say it</div><div class="tw ${lg==='ja'?'ja':''} ${lg==='ar'?'ar':''} noi18n">${esc(w.w.replace(/[\p{P}]/gu,''))}</div>${rom&&!/[^\x00-\x7F]/.test(rom)?`<div class="pr-rom noi18n">${esc(rom)}</div>`:''}
   ${syl.length>1?`<div class="pr-syl noi18n">${syl.map((s,k)=>`<span class="${k===hot?'hot':''}">${esc(s)}</span>`).join('')}</div>`:''}
   <div class="pr-tip ${w.tip?'noi18n':''}">${esc(w.tip||PRON_TIP[lg]||PRON_TIP.en)}</div>
   <div class="pr-row"><button class="pr-sbtn spk" id="tl">${ic('speaker')}Listen</button><button class="pr-sbtn" id="ts">${ic('turtle')}Slow</button><button class="pr-sbtn" id="tt">${ic('micw')}Try it</button></div></div>`;
  i18nRefresh&&i18nRefresh();
  const word=w.w.replace(/[\p{P}]/gu,'');
  $('#tl',t).onclick=()=>speak(word,LANGS[lg].code);
  $('#ts',t).onclick=()=>{pronSlow(word,LANGS[lg].code);const ss=$$('.pr-syl span',t);ss.forEach((s,k)=>setTimeout(()=>{ss.forEach(x=>x.classList.remove('hot'));s.classList.add('hot')},k*420))};
  $('#tt',t).onclick=async()=>{const b=$('#tt',t);const sr=petListen(LANGS[lg].code);if(!sr){petBubble('neko',"This browser can't check speaking yet.");return}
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
2. For each target word, in the same order, set "ok": true if it was said clearly enough for a native speaker to understand it, false if it was missing, a different word, or badly mispronounced.
3. For each word that is not ok, write "tip": one short sentence in ${ui} on how to pronounce it, with a simple sound-alike spelling (for example "ku-da-SAI").
4. "cheer": one short, warm, encouraging line from Neko the cat, in ${ui}.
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
