/* ===== Polyneco dictionary core (shared by the app and the website) =====
   Data: dict/meta.json + dict/<lang>.json, one row per entry, '' when a language has no word.
   ja = "word|reading|romaji", ar = "word|transliteration", en = meaning. src: c = checked everyday word, j = course word. */
const DICT={base:'dict/',meta:null,rows:{},keys:{},loading:{},LANGS:['en','ja','es','fr','de','ar','zh']};
const DICT_TOPICS={phrases:['Phrases','フレーズ','常用语','Frases','Expressions','Ausdrücke','عبارات'],numbers:['Numbers','数字','数字','Números','Nombres','Zahlen','الأرقام'],time:['Time','時間','时间','Tiempo','Temps','Zeit','الوقت'],colors:['Colors','色','颜色','Colores','Couleurs','Farben','الألوان'],people:['People','人','人物','Personas','Personnes','Menschen','الناس'],family:['Family','家族','家庭','Familia','Famille','Familie','العائلة'],body:['Body','体','身体','Cuerpo','Corps','Körper','الجسم'],health:['Health','健康','健康','Salud','Santé','Gesundheit','الصحة'],food:['Food','食べ物','食物','Comida','Nourriture','Essen','الطعام'],drinks:['Drinks','飲み物','饮料','Bebidas','Boissons','Getränke','المشروبات'],kitchen:['Kitchen','台所','厨房','Cocina','Cuisine','Küche','المطبخ'],house:['Home','家','家','Casa','Maison','Zuhause','البيت'],clothes:['Clothes','服','衣服','Ropa','Vêtements','Kleidung','الملابس'],weather:['Weather','天気','天气','Tiempo','Météo','Wetter','الطقس'],nature:['Nature','自然','自然','Naturaleza','Nature','Natur','الطبيعة'],animals:['Animals','動物','动物','Animales','Animaux','Tiere','الحيوانات'],places:['Places','場所','地点','Lugares','Lieux','Orte','الأماكن'],transport:['Travel','交通','交通','Transporte','Transports','Verkehr','المواصلات'],school:['School','学校','学校','Escuela','École','Schule','المدرسة'],work:['Work','仕事','工作','Trabajo','Travail','Arbeit','العمل'],technology:['Tech','テクノロジー','科技','Tecnología','Technologie','Technik','التقنية'],shopping:['Shopping','買い物','购物','Compras','Achats','Einkaufen','التسوق'],hobbies:['Hobbies','趣味','爱好','Aficiones','Loisirs','Hobbys','الهوايات'],feelings:['Feelings','気持ち','情感','Emociones','Émotions','Gefühle','المشاعر'],adjectives:['Describing','形容詞','形容词','Adjetivos','Adjectifs','Adjektive','الصفات'],verbs:['Verbs','動詞','动词','Verbos','Verbes','Verben','الأفعال'],words:['Small words','基本の言葉','基础词','Palabras básicas','Petits mots','Kleine Wörter','كلمات أساسية']};
const DICT_UI_COL={en:0,ja:1,zh:2,es:3,fr:4,de:5,ar:6};
function dictTopicName(t,ui){const r=DICT_TOPICS[t];return r?(r[DICT_UI_COL[ui]]||r[0]):t}
function dictNorm(s){s=String(s||'').toLowerCase().normalize('NFKC');
 s=s.replace(/[ً-ْٰـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 s=s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
 s=s.normalize('NFD').replace(/[̀-ͯ]/g,'').normalize('NFC');
 return s.replace(/[’'`]/g,"'").replace(/[¿¡?!.。、,]/g,'').trim()}
const DICT_ART=/^(el|la|los|las|un|una|le|les|l'|un|une|der|die|das|ein|eine|to|the|a|an) /;
function dictKeys(l,v){if(!v)return [];const out=[];const add=x=>{x=dictNorm(x);if(!x)return;out.push(x);const y=x.replace(DICT_ART,'');if(y!==x)out.push(y);if(l==='ar'&&x.startsWith('ال'))out.push(x.slice(2))};
 if(l==='ja'){const p=v.split('|');add(p[0]);add(p[1]);add(p[2]);if(p[2])add(p[2].replace(/ou/g,'o').replace(/uu/g,'u'))}
 else if(l==='ar'){const p=v.split('|');add(p[0]);p[1]&&add(p[1].normalize('NFD').replace(/[̀-ͯʿʾ]/g,''))}
 else if(l==='en'){const m=v.split('|')[0].replace(/\([^)]*\)/g,' ');add(m);m.split(/[,;\/]/).forEach(add)}
 else v.split(/[,;\/]/).forEach(add);
 return [...new Set(out)]}
async function dictLoad(langs){const need=['meta',...langs.filter(l=>DICT.LANGS.includes(l))];
 await Promise.all(need.map(n=>{if(n==='meta'?DICT.meta:DICT.rows[n])return null;
  if(!DICT.loading[n])DICT.loading[n]=fetch(DICT.base+n+'.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>{if(n==='meta')DICT.meta=j;else{DICT.rows[n]=j;DICT.keys[n]=j.map(v=>dictKeys(n,v))}}).catch(e=>{DICT.loading[n]=null;throw e});
  return DICT.loading[n]}))}
/* search: query in any loaded language; returns [{i, via, score}] best first */
function dictSearch(q,langs,limit=60){q=dictNorm(q);if(!q||!DICT.meta)return [];q=q.replace(DICT_ART,'')||q;
 const cjk=/[぀-鿿]/.test(q),best=new Map();
 for(const l of langs){const K=DICT.keys[l];if(!K)continue;
  for(let i=0;i<K.length;i++){const ks=K[i];let s=0;
   for(const k of ks){let t=0;if(k===q)t=100;else if(k.startsWith(q))t=q.length>1||cjk?62-Math.min(20,k.length-q.length):0;else if(q.length>2||cjk){if((' '+k+' ').includes(' '+q+' '))t=48;else if(cjk&&k.includes(q))t=30}if(t>s)s=t}
   if(!s)continue;if(DICT.meta.src[i]==='c')s+=12;const lv=DICT.meta.lvl[i];if(lv)s+=({A1:8,A2:6,B1:4,B2:2,C1:0})[lv]||0;
   const o=best.get(i);if(!o||s>o.score)best.set(i,{i,via:l,score:s})}}
 return [...best.values()].sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,limit)}
function dictTopicList(t){const m=DICT.meta;const r=[];if(!m)return r;for(let i=0;i<m.n;i++)if(m.topic[i]===t)r.push({i,via:'',score:0});return r}
function dictTopics(){const m=DICT.meta,seen=[];if(!m)return seen;m.topic.forEach(t=>{if(t&&!seen.includes(t))seen.push(t)});return seen}
function dictDaily(){const m=DICT.meta;if(!m)return -1;const ids=[];for(let i=0;i<m.n;i++)if(m.src[i]==='c'&&!['phrases','numbers','words'].includes(m.topic[i]))ids.push(i);
 const d=new Date(),k=d.getFullYear()*372+d.getMonth()*31+d.getDate();return ids[(k*2654435761>>>0)%ids.length]}
/* one entry in one language → {w: main text, sub: reading/transliteration, say: text to speak, auto} */
function dictCell(i,l){const v=DICT.rows[l]&&DICT.rows[l][i];if(!v)return null;const auto=DICT.meta.src[i]==='j'&&!['ja','en'].includes(l);
 if(l==='ja'){const [w,r,ro]=v.split('|');return{w,sub:(r&&r!==w?r+' · ':'')+(ro||''),say:w,auto}}
 if(l==='ar'){const [w,t]=v.split('|');return{w,sub:t||'',say:w,auto}}
 if(l==='en'){const [w,g]=v.split('|');return{w,sub:g||'',say:w.split(/[;,(]/)[0],auto}}
 return{w:v,sub:'',say:v,auto}}
const DICT_STR={
 search:['Search any word','単語を検索','搜索单词','Busca una palabra','Cherche un mot','Wort suchen','ابحث عن كلمة'],
 showing:['Showing your languages','あなたの言語で表示中','显示你的语言','Mostrando tus idiomas','Tes langues affichées','Deine Sprachen','لغاتك المعروضة'],
 today:['Word of the day','今日の単語','每日一词','Palabra del día','Mot du jour','Wort des Tages','كلمة اليوم'],
 topics:['Browse by topic','トピックから探す','按主题浏览','Explora por tema','Parcourir par thème','Nach Thema','تصفح حسب الموضوع'],
 loading:['Opening the dictionary…','辞書を開いています…','正在打开词典…','Abriendo el diccionario…','Ouverture du dictionnaire…','Wörterbuch wird geöffnet…','جارٍ فتح القاموس…'],
 failed:['The dictionary didn’t load. Check your connection and try again.','辞書を読み込めませんでした。接続を確認してもう一度お試しください。','词典加载失败，请检查网络后重试。','El diccionario no cargó. Revisa tu conexión e inténtalo de nuevo.','Le dictionnaire ne s’est pas chargé. Vérifie ta connexion et réessaie.','Das Wörterbuch wurde nicht geladen. Prüfe deine Verbindung.','لم يتم تحميل القاموس. تحقق من اتصالك وحاول مجددا.'],
 none:['No words found. Try another spelling.','見つかりませんでした。別の書き方を試してね。','没有找到，换个写法试试。','No hay resultados. Prueba otra forma.','Aucun résultat. Essaie une autre orthographe.','Nichts gefunden. Versuch eine andere Schreibweise.','لا نتائج. جرّب كتابة أخرى.'],
 nolang:['No word in your languages yet','まだこの言語の訳がありません','暂无你的语言的词','Aún no está en tus idiomas','Pas encore dans tes langues','Noch nicht in deinen Sprachen','غير متوفرة بلغاتك بعد'],
 auto:['auto','自動','自动','auto','auto','auto','تلقائي'],
 autoT:['Matched automatically from open word lists. It may be less exact.','オープンな単語データから自動で対応づけました。少し不正確な場合があります。','由开放词库自动匹配，可能不够准确。','Emparejado automáticamente con listas abiertas. Puede ser menos exacto.','Associé automatiquement depuis des listes ouvertes. Peut être moins précis.','Automatisch aus offenen Wortlisten zugeordnet. Kann ungenauer sein.','مطابقة تلقائية من قوائم مفتوحة، قد تكون أقل دقة.'],
 course:['course word','コースの単語','课程词汇','palabra del curso','mot du cours','Kurswort','كلمة الدرس'],
 words:['words','語','个词','palabras','mots','Wörter','كلمة'],
 pick:['Pick the languages to show','表示する言語を選んでね','选择要显示的语言','Elige los idiomas','Choisis les langues','Wähle die Sprachen','اختر اللغات'],
 credit:['Everyday words checked by Polyneco. Course words from open word lists, with meanings written by Gemini; rows tagged auto were matched with Open Multilingual Wordnet and OdeNet (CC BY / CC BY-SA).','日常の単語はPolynecoが確認済み。コースの単語はオープンな単語リストから、他の言語はOpen Multilingual WordnetとOdeNetで対応づけ（CC BY / CC BY-SA）。','日常词汇经 Polyneco 校对。课程词汇来自开放词表，其他语言由 Open Multilingual Wordnet 与 OdeNet 匹配（CC BY / CC BY-SA）。','Palabras cotidianas revisadas por Polyneco. Palabras del curso de listas abiertas; otros idiomas con Open Multilingual Wordnet y OdeNet (CC BY / CC BY-SA).','Mots du quotidien vérifiés par Polyneco. Mots du cours issus de listes ouvertes ; autres langues via Open Multilingual Wordnet et OdeNet (CC BY / CC BY-SA).','Alltagswörter von Polyneco geprüft. Kurswörter aus offenen Listen; andere Sprachen über Open Multilingual Wordnet und OdeNet (CC BY / CC BY-SA).','كلمات يومية راجعتها Polyneco. كلمات الدروس من قوائم مفتوحة، واللغات الأخرى عبر Open Multilingual Wordnet وOdeNet (CC BY / CC BY-SA).']};
const dictT=(k,ui)=>{const r=DICT_STR[k];return r?(r[DICT_UI_COL[ui]]||r[0]):k};
const DICT_TC={phrases:'#F07A1F',numbers:'#3BA8F5',time:'#9B7BF7',colors:'#FF6FA8',people:'#19B5A5',family:'#FF6FA8',body:'#F2545B',health:'#34C77B',food:'#F9994B',drinks:'#3BA8F5',kitchen:'#FFC93C',house:'#19B5A5',clothes:'#9B7BF7',weather:'#3BA8F5',nature:'#34C77B',animals:'#F07A1F',places:'#19B5A5',transport:'#3BA8F5',school:'#FFC93C',work:'#9B7BF7',technology:'#3BA8F5',shopping:'#FF6FA8',hobbies:'#34C77B',feelings:'#F2545B',adjectives:'#9B7BF7',verbs:'#F07A1F',words:'#A8968A'};
/* the card for one entry, showing only `show` languages */
function dictCardHTML(r,show,ui,q,{flagFn,spk,esc:E,lgName}){const m=DICT.meta,i=r.i,t=m.topic[i],col=DICT_TC[t]||(m.lvl[i]?'#F07A1F':'#B9A89A');
 const rows=show.map(l=>{const c=dictCell(i,l);if(!c)return '';const rtl=l==='ar';
  return `<div class="dxr">${flagFn(l)}<div class="dxw"><b class="${l==='ja'?'ja':''} ${rtl?'ar':''}" ${rtl?'dir="rtl"':''} lang="${l}">${E(c.w)}</b>${c.sub?`<small ${l==='en'?'class="dxg"':''}>${E(c.sub)}</small>`:''}</div>${c.auto?`<span class="dxa" title="${E(dictT('autoT',ui))}">${E(dictT('auto',ui))}</span>`:''}<button class="dxs" data-say="${E(c.say)}" data-l="${l}" aria-label="Play ${E(lgName(l))}">${spk}</button></div>`}).join('');
 const via=r.via&&!show.includes(r.via)&&q?`<div class="dxv">“${E(q)}”</div>`:'';
 const tags=[t?`<span class="dxt" style="background:${col}1f;color:${col}">${E(dictTopicName(t,ui))}</span>`:'',m.lvl[i]&&show.includes('ja')?`<span class="dxt" style="background:#F07A1F1f;color:#D9620C">${m.lvl[i]} · ${E(dictT('course',ui))}</span>`:''].join('');
 return `<div class="dxc" style="--dc:${col}">${via}${rows||`<div class="dxn">${E(dictT('nolang',ui))}</div>`}${tags?`<div class="dxtg">${tags}</div>`:''}</div>`}
const DICT_CSS=`.dxc{flex:none;background:#fff;border-radius:20px;padding:12px 14px 12px 16px;box-shadow:0 1px 3px rgba(154,66,18,.07),0 6px 18px rgba(154,66,18,.06);border:1.5px solid #F1E6DB;position:relative;overflow:hidden;animation:dxin .35s cubic-bezier(.3,1.55,.5,1) both}
.dxc:before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--dc)}
@keyframes dxin{from{opacity:0;transform:translateY(8px) scale(.98)}}
.dxr{display:flex;align-items:center;gap:10px;padding:6px 0}.dxr+.dxr{border-top:1.5px dashed #F1E6DB}
.dxr .flag,.dxr img,.dxr svg:first-child{flex:none}
.dxw{flex:1;min-width:0;display:flex;flex-direction:column}.dxw b{font-size:20px;font-weight:900;color:#3A2A20;line-height:1.25;overflow-wrap:anywhere}.dxw b.ar{font-family:'Baloo Bhaijaan 2',Nunito,sans-serif;text-align:right}.dxw b.ja{font-family:'M PLUS Rounded 1c',Nunito,sans-serif}
.dxw small{font-weight:800;font-size:13px;color:#A8968A}.dxw small.dxg{font-size:12px}
.dxs{flex:none;width:38px;height:38px;border-radius:13px;background:#3BA8F5;box-shadow:0 3px 0 #2183cc;display:grid;place-items:center;color:#fff;border:0;cursor:pointer;transition:transform .2s cubic-bezier(.3,1.55,.5,1)}.dxs:active{transform:scale(.88)}.dxs svg{width:20px;height:20px}
.dxa{flex:none;font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:.04em;color:#9B7BF7;background:#9B7BF71a;border-radius:999px;padding:3px 7px;cursor:help}
.dxv{font-weight:900;font-size:12px;color:#A8968A;margin-bottom:2px}.dxn{font-weight:800;color:#A8968A;padding:6px 0}
.dxtg{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.dxt{font-size:11px;font-weight:900;border-radius:999px;padding:4px 9px}
.dxtop{flex:none;display:flex;gap:8px;flex-wrap:wrap}.dxtop button{border:0;cursor:pointer;font-weight:900;font-size:13px;border-radius:999px;padding:8px 13px;color:#fff;background:var(--c);box-shadow:0 3px 0 rgba(0,0,0,.12);transition:transform .2s cubic-bezier(.3,1.55,.5,1)}.dxtop button:active{transform:translateY(2px) scale(.96)}
.dxday{flex:none;border-radius:24px;padding:16px;background:linear-gradient(135deg,#FFC93C,#F9994B);color:#fff}.dxday h3{margin:0 0 10px;font-size:15px;font-weight:1000;display:flex;align-items:center;gap:6px}.dxday .dxc{animation:none}
.dxlg{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.dxlg .dxl{display:inline-flex;align-items:center;gap:6px;padding:6px 11px 6px 7px;border-radius:999px;background:#fff;border:1.5px solid #F1E6DB;font-weight:900;font-size:13px;color:#6E5A4C;cursor:pointer}.dxlg .dxl.on{border-color:#F07A1F;background:#FFF4EA;color:#B9510A}
.dxcred{font-size:11px;font-weight:700;color:#A8968A;line-height:1.5;margin-top:14px}`;
