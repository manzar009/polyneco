"""Dictionary UI fixes for the app (app/index.html) and the website (index.html):
- at most 2 word/kanji windows open at a time (the newest and the one before it)
- the word list starts with recent searches, or with words grouped by unit when there are none
- the left box holds the kanji (or the main word in other languages); kana is the second heading
- the meaning is shown once
Run once on each file: python3 fix_ui.py app/index.html index.html"""
import sys

def rep(s, old, new, label):
    assert s.count(old) == 1, (label, s.count(old))
    return s.replace(old, new, 1)

APP_JS = r'''
/* ===== Dictionary list: recent searches, words by unit, kanji box on the left ===== */
const DREC_MAX=24;
function dictRecent(lg){S.drecent=S.drecent||{};return S.drecent[lg]=S.drecent[lg]||[]}
function dictRemember(id){const r=dictRecent(L()),i=r.indexOf(id);if(i>=0)r.splice(i,1);r.unshift(id);r.length=Math.min(r.length,DREC_MAX);save()}
function boxFz(t){const n=[...String(t)].length;return n<=1?32:n<=2?28:n<=3?23:n<=5?18:15}
function dictRowHTML(w,withDeck=true){const ja=L()==='ja',ar=L()==='ar',box=ja&&w.kanji?w.kanji:w.word,rom=ja?String(w.rom||'').split(' · ')[0]:(w.rom||'');
 const h2=ja&&w.kanji&&w.kanji!==w.word?w.word:'',sub=ja?rom:(rom&&rom!==w.word?rom:'');
 return `<div class="listrow drow" role="button" tabindex="0" data-w="${w.id}"><span class="dbox ${ja?'ja':''} ${ar?'ar':''} noi18n" ${ar?'dir="rtl"':''} style="font-size:${boxFz(box)}px">${esc(box)}</span><div class="grow">${h2?`<b class="dh2 ja noi18n">${esc(h2)}</b>`:''}${sub?`<div class="tiny muted b noi18n">${esc(sub)}</div>`:''}<div class="dmean b">${esc(w.en)}</div></div>${withDeck?deckBtn(w.id):''}</div>`}
(function(){const st=document.createElement('style');st.textContent=`.drow{align-items:center}.dbox{flex:none;min-width:58px;max-width:46%;height:58px;padding:0 10px;border-radius:16px;background:#FFF3E2;color:#3A2A20;display:grid;place-items:center;font-weight:900;line-height:1.05;text-align:center;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.dbox.ja{font-family:'M PLUS Rounded 1c',Nunito,sans-serif}.dh2{display:block;font-size:19px;font-weight:900;color:#3A2A20;line-height:1.25}.dmean{font-size:15px;color:#6E5A4C}.dgrp{display:flex;align-items:center;gap:8px;margin:14px 2px 6px}.dgrp b{font-size:17px;font-weight:1000}.dgrp i{width:12px;height:12px;border-radius:4px;flex:none}.dgrp span{flex:1}.dmore{align-self:flex-start;font-weight:900;font-size:13px;color:#D9620C;padding:6px 4px}`;document.head.appendChild(st)})();
function dictHomeHTML(lg){const rec=dictRecent(lg).filter(id=>{try{return !!W(id,lg)}catch(e){return false}});
 if(rec.length)return `<div class="dgrp"><span><b>Recent searches</b></span><button class="dmore" id="drclr">Clear</button></div>${rec.map(id=>dictRowHTML(W(id,lg))).join('')}`;
 const C=COURSES[lg];if(!C||!C.units)return '';
 return Object.keys(C.units).flatMap(lv=>C.units[lv].map((u,i)=>({u,lv,i}))).slice(0,14).map(({u,lv,i})=>`<div class="dgrp"><i style="background:${u.color||'#F07A1F'}"></i><span><b>${esc(u.name)}</b> <span class="tiny muted b">${lv}</span></span></div>
  <div class="col" style="gap:8px" data-grp="${lv}-${i}">${u.words.slice(0,5).map(id=>dictRowHTML(W(id,lg))).join('')}</div>${u.words.length>5?`<button class="dmore" data-more="${lv}-${i}">See all ${u.words.length} words</button>`:''}`).join('')}
function wireDictList(list,redraw){const lg=L();
 $$('[data-w]',list).forEach(b=>b.onclick=e=>{if(e.target.closest('[data-dw],.dkbtn,[data-deck]'))return;dictRemember(b.dataset.w);wordSheet(b.dataset.w)});
 $$('[data-more]',list).forEach(b=>b.onclick=()=>{const [lv,i]=b.dataset.more.split('-'),u=COURSES[lg].units[lv][+i],box=$(`[data-grp="${lv}-${i}"]`,list);box.innerHTML=u.words.map(id=>dictRowHTML(W(id,lg))).join('');b.remove();wireDictList(box,redraw)});
 const c=$('#drclr',list);if(c)c.onclick=()=>{S.drecent[lg]=[];save();redraw()};
 try{wireDeckBtns(list)}catch(e){}}
'''

def fix_app(s):
    # 1) at most 2 sheets/pop-ups open
    s = rep(s, "function sheet(html,{center=false,onClose}={}){const v=document.createElement('div');",
            "function sheet(html,{center=false,onClose}={}){{const op=[...APP.querySelectorAll(':scope>.veil')];while(op.length>=2)op.shift().remove()}const v=document.createElement('div');", 'app sheet')
    # 2) word page: kanji H1, kana H2
    s = rep(s, '${ja&&w.kanji?`<div class="ja b muted noi18n" style="font-size:16px">${esc(w.word)}</div>`:\'\'}',
            '${ja&&w.kanji&&w.kanji!==w.word?`<div class="ja noi18n" style="font-size:24px;font-weight:900;color:var(--ink);line-height:1.2;margin-top:4px">${esc(w.word)}</div>`:\'\'}', 'app wordSheet kana')
    s = rep(s, 'style="font-size:34px;font-weight:900;line-height:1.15">${ja&&w.kanji?kjSpan(w.kanji):esc(w.word)}',
            'style="font-size:42px;font-weight:900;line-height:1.1">${ja&&w.kanji?kjSpan(w.kanji):esc(w.word)}', 'app wordSheet h1')
    # 3) course word list: recent / groups when empty, kanji box rows, meaning once
    old_list = "list.innerHTML=ws.length?ws.map(w=>`<div class=\"listrow\" role=\"button\" tabindex=\"0\" data-w=\"${w.id}\"><span style=\"width:48px;display:grid;place-items:center\">${picHTML(w,34)}</span><div class=\"grow\"><b style=\"font-size:18px\">${word(w)}</b>${w.rom?`<span class=\"small muted b\"> · ${esc(w.rom)}</span>`:''}<div class=\"small muted b\">${esc(w.en)}</div></div>${deckBtn(w.id)}</div>`).join(''):`<div class=\"empty\">${mine?'Play a lesson and your words will appear here.':'No words found.'}</div>`;\n  $$('[data-w]',list).forEach(b=>b.onclick=()=>wordSheet(b.dataset.w));wireDeckBtns(list)};"
    new_list = "if(!q&&!mine&&!adding&&COURSES[L()]){list.innerHTML=dictHomeHTML(L());wireDictList(list,draw);return}\n  list.innerHTML=ws.length?ws.map(w=>dictRowHTML(w)).join(''):`<div class=\"empty\">${mine?'Play a lesson and your words will appear here.':'No words found.'}</div>`;\n  wireDictList(list,draw)};"
    s = rep(s, old_list, new_list, 'app list')
    # helpers before the course list function
    s = rep(s, "\nfunction courseWordsList(mine=false,q0='',adding=false){", APP_JS + "\nfunction courseWordsList(mine=false,q0='',adding=false){", 'app helpers')
    # Library > Dictionary opens the course words (recent / by unit) when the language has a course; a button opens the full dictionary
    s = rep(s, "function dictionary(mine=false,q0='',adding=false){if(mine||adding)return courseWordsList(mine,q0,adding);",
            "function dictionary(mine=false,q0='',adding=false,full=false){if(mine||adding||(!full&&COURSES[L()]))return courseWordsList(mine,q0,adding);", 'app router')
    s = rep(s, "<h2 class=\"h2\">${mine?'My words':'Dictionary'}</h2>${flag(L())}</div>",
            "<h2 class=\"h2\">${mine?'My words':'Dictionary'}</h2>${!mine&&!adding?`<button class=\"chip\" id=\"dfull\" style=\"margin-left:auto\">${ic('search')}All languages</button>`:flag(L())}</div>", 'app full button')
    s = rep(s, " $('#q',d).oninput=draw;$('#bk',d).onclick=()=>go('library');if(q0)$('#q',d).value=q0;draw();",
            " $('#q',d).oninput=draw;$('#bk',d).onclick=()=>go('library');if(q0)$('#q',d).value=q0;draw();\n {const f=$('#dfull',d);if(f)f.onclick=()=>{Sound.tap();dictionary(false,$('#q',d).value.trim(),false,true)}}", 'app full wire')
    return s

SITE_JS = r'''
/* ---- dictionary list: recent searches, words by unit, kanji box on the left ---- */
function dictRecent13(lg){S.drecent=S.drecent||{};return S.drecent[lg]=S.drecent[lg]||[]}
function dictRemember13(id){const r=dictRecent13(L()),i=r.indexOf(id);if(i>=0)r.splice(i,1);r.unshift(id);r.length=Math.min(r.length,24);save()}
function boxFz13(t){const n=[...String(t)].length;return n<=1?36:n<=2?30:n<=3?25:n<=5?19:15}
function rowHTML13(w,lg){const ja=lg==='ja',box=ja&&w.kanji?w.kanji:w.word,rom=ja?String(w.rom||'').split(' · ')[0]:(w.rom||'');const h2=ja&&w.kanji&&w.kanji!==w.word?w.word:'',sub=ja?rom:(rom&&rom!==w.word?rom:'');
 return `<div class="wcard13" data-id="${w.id}" role="button" tabindex="0"><span class="wbox13 ${lgCls(lg)}" dir="auto" style="font-size:${boxFz13(box)}px">${esc(box)}</span><div class="grow13">${h2?`<b class="ja">${esc(h2)}</b>`:''}${sub?`<span class="r">${esc(sub)}</span>`:''}<small>${esc(MEAN(w.id))}</small></div>${deckBtn(w.id)}</div>`}
(function(){const st=document.createElement('style');st.textContent='.wbox13{flex:none;min-width:64px;max-width:48%;height:64px;padding:0 12px;border-radius:18px;background:var(--o50);display:grid;place-items:center;font-weight:1000;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.grow13 b{font-size:21px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.grow13 small{font-size:15px;font-weight:800;color:var(--ink2)}.dgrp13{grid-column:1/-1;display:flex;align-items:center;gap:10px;margin-top:10px}.dgrp13 b{font-size:19px;font-weight:1000}.dgrp13 i{width:14px;height:14px;border-radius:5px}.dgrp13 small{color:var(--mute);font-weight:900}.dgrp13 .sp{flex:1}.wm13 .wk{font-size:30px!important;color:var(--ink)!important}';document.head.appendChild(st)})();
function dictHome13(box,lg){const rec=dictRecent13(lg).filter(id=>{try{return !!W(id,lg)}catch(e){return false}});const C=CRS();
 if(rec.length)box.innerHTML=`<div class="dgrp13"><b>Recent searches</b><span class="sp"></span><button class="btn sm ghost" id="drclr">Clear</button></div>${rec.map(id=>rowHTML13(W(id,lg),lg)).join('')}`;
 else box.innerHTML=Object.keys(C.units).flatMap(lv=>C.units[lv].map((u,i)=>({u,lv,i}))).slice(0,14).map(({u,lv,i})=>`<div class="dgrp13"><i style="background:${u.color||'#F07A1F'}"></i><b>${esc(u.name)}</b><small>${lv}</small><span class="sp"></span>${u.words.length>6?`<button class="btn sm ghost" data-more="${lv}-${i}">See all ${u.words.length}</button>`:''}</div>${u.words.slice(0,6).map(id=>rowHTML13(W(id,lg),lg)).join('')}`).join('');
 const redo=()=>dictHome13(box,lg);
 $$('.wcard13',box).forEach(c=>c.addEventListener('click',()=>{dictRemember13(c.dataset.id);wordModal(c.dataset.id)}));wireDeck(box);
 const cl=$('#drclr',box);if(cl)cl.addEventListener('click',()=>{S.drecent[lg]=[];save();redo()});
 $$('[data-more]',box).forEach(b=>b.addEventListener('click',()=>{const [lv,i]=b.dataset.more.split('-'),u=C.units[lv][+i],h=b.closest('.dgrp13');let n=h.nextElementSibling;while(n&&n.classList.contains('wcard13')){const x=n.nextElementSibling;n.remove();n=x}h.insertAdjacentHTML('afterend',u.words.map(id=>rowHTML13(W(id,lg),lg)).join(''));b.remove();
  let m=h.nextElementSibling;while(m&&m.classList.contains('wcard13')){const c=m;c.addEventListener('click',()=>{dictRemember13(c.dataset.id);wordModal(c.dataset.id)});m=m.nextElementSibling}wireDeck(box)}))}
'''

def fix_site(s):
    s = rep(s, "function modal(html){const o=document.createElement('div');",
            "function modal(html){{const op=[...document.querySelectorAll('body>.ov')];while(op.length>=2)op.shift().remove()}const o=document.createElement('div');", 'site modal')
    s = rep(s, "  const ws=src.map(id=>W(id,lg)).filter(w=>!q||[w.word,w.rom,w.kanji,MEAN(w.id),w.en].some(x=>nrm(x).includes(q))).slice(0,240);",
            "  if(!q&&!mine){dictHome13($('#dg',body),lg);return}\n  const ws=src.map(id=>W(id,lg)).filter(w=>!q||[w.word,w.rom,w.kanji,MEAN(w.id),w.en].some(x=>nrm(x).includes(q))).slice(0,240);", 'site home')
    old_t = "ws.map(w=>`<div class=\"wcard13\" data-id=\"${w.id}\" role=\"button\" tabindex=\"0\"><div class=\"grow13\"><b class=\"${lgCls(lg)}\" dir=\"auto\">${esc(lg==='ja'&&w.kanji?w.kanji:w.word)}</b>${lg==='ja'&&w.kanji&&w.kanji!==w.word?`<span class=\"ja r\">${esc(w.word)}</span>`:w.rom?`<span class=\"r\">${esc(w.rom)}</span>`:''}<small>${esc(MEAN(w.id))}</small></div>${deckBtn(w.id)}</div>`).join('')"
    s = rep(s, old_t, "ws.map(w=>rowHTML13(w,lg)).join('')", 'site row')
    s = rep(s, "  $$('.wcard13',body).forEach(c=>c.addEventListener('click',()=>wordModal(c.dataset.id)));wireDeck(body)};",
            "  $$('.wcard13',body).forEach(c=>c.addEventListener('click',()=>{dictRemember13(c.dataset.id);wordModal(c.dataset.id)}));wireDeck(body)};", 'site click')
    s = rep(s, "const _vW13=vWords;vWords=function(v){", SITE_JS + "\nconst _vW13=vWords;vWords=function(v){", 'site helpers')
    return s

for p in sys.argv[1:]:
    s = open(p, encoding='utf8').read()
    s = fix_site(s) if p.endswith('/index.html') and '/app/' not in p and not p.startswith('app/') else fix_app(s)
    open(p, 'w', encoding='utf8').write(s)
    print('fixed', p)
