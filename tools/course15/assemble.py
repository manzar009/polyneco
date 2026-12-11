# Polyneco v15: build the new courses from the Gemini outputs and write them into the app and the website.
# usage: python3 tools/course15/assemble.py <courses_v14.json> [--write]
import json,re,sys,os
H=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.join(H,'..','..')
sys.path.insert(0,H)
from courses_io import read_app,write_app,read_site,write_site
from romaji import romaji
from jroma import jroma,segs,k2h,PUN
SCOL={'en':0,'ja':1,'es':3,'fr':4,'de':5,'ar':6}
UI=['ja','zh','es','fr','de','ar']
BC=['idle','happy','confused','sleepy','love','playful']
COL=['#F9994B','#34C77B','#3BA8F5','#9B7BF7','#FF6FA8','#19B5A5','#FFB020']
PFX={'ja':'j','es':'es','fr':'fr','de':'de','ar':'ar','en':'en'}
base=json.load(open(sys.argv[1]))
TR={u:(json.load(open(os.path.join(ROOT,'app','tr',u+'.json'))) if os.path.exists(os.path.join(ROOT,'app','tr',u+'.json')) else {}) for u in UI}
strings=[];seen=set();report=[];voice={k:[] for k in SCOL}
def need(s,k,ctx=''):
    s=(s or '').strip()
    if s and (s,k) not in seen: seen.add((s,k));strings.append([s,k,ctx] if ctx else [s,k])
gap1=lambda t:isinstance(t,str) and len(re.findall(r'\{[^{}]+\}',t))==1 and t.count('{')==1 and t.count('}')==1
plain=lambda t:re.sub(r'[{}]','',t or '').strip()
def wmeans(en,ctx,lg,given=None):
    o={}
    for u in UI:
        if u==lg:continue
        v=(given or {}).get(u) or TR[u].get(en)
        if v:o[u]=v
    need(en,'w',ctx);return o
def jrow_a(s):  # A1/A2 Japanese: kana line with the gap is the main line
    t=s.get('t','');k=s.get('kanji','');en=s.get('en','')
    if not(gap1(t) and en):return None
    return [en,t,jroma(plain(t),plain(k) or plain(t)),plain(k) or plain(t)]
def jrow_b(s):  # B1+: kanji line with the gap is the main line
    j=s.get('ja','');k=s.get('kana','');en=s.get('en','')
    if not(gap1(j) and k and en):return None
    return [en,j,jroma(plain(k),plain(j)),plain(j)]
def row(lg,s):
    t=s.get('t','');en=t if lg=='en' else s.get('en','')
    if not(gap1(t) and en):return None
    r=['']*7;r[0]=plain(en) if lg!='en' else t;r[SCOL[lg]]=t;return r
def nextid(words,lg):
    n=max(int(re.sub(r'\D','',k)) for k in words)
    while True:
        n+=1;yield f'{PFX[lg]}{n}'
def build_a(lg,lv,C):
    f=os.path.join(H,'out',f'hand_{lg}_{lv}.json')
    if not os.path.exists(f):f=os.path.join(H,'out',f'{lg}_{lv}.json')
    plan=json.load(open(os.path.join(H,'plan',f'{lg}_{lv}.json')))
    if not os.path.exists(f):report.append(f'{lg} {lv}: no output yet, kept as it was');return
    st=json.load(open(f));U=plan['units']
    if len(st.get('units',{}))<len(U):report.append(f'{lg} {lv}: only {len(st.get("units",{}))}/{len(U)} lessons written, kept as it was');return
    old_sent=C['sent'];G=C['grammar'][lv];ids=nextid(C['words'],lg)
    # old rows per grammar point (they are its examples, with the gap already marked)
    exrows={}
    for k,rows in old_sent.items():
        if not k.startswith(lv+'-'):continue
        for r in rows:
            en=plain(r[0]).strip()
            for gi,g in enumerate(G):
                if en in [plain(e[0] if lg=='en' else e[3]) for e in g[3]]:exrows.setdefault(gi,[]);
                if en in [plain(e[0] if lg=='en' else e[3]) for e in g[3]] and all(plain(x[0])!=en for x in exrows[gi]):exrows[gi].append(r)
    units=[];sent={k:v for k,v in old_sent.items() if not k.startswith(lv+'-')};bad=0
    for k,u in enumerate(U):
        res=st['units'][str(k)];words=list(st['groups'][k])
        for x in res.get('extra') or []:
            w=x.get('w') or '';en=x.get('en') or ''
            if not w or not en:continue
            i=next(ids)
            if lg=='ja':kana=x.get('tr') or w;C['words'][i]=[kana,romaji(kana,False,keepou=en.startswith('to ')),x.get('kanji') or (w if w!=kana else ''),en,wmeans(en,w,lg,x)]
            else:C['words'][i]=[w,x.get('tr') or '','',en,wmeans(en,w,lg,x)]
            words.append(i)
        rows=[]
        for s in res.get('sentences') or []:
            r=jrow_a(s) if lg=='ja' else row(lg,s)
            if r:rows.append(r)
            else:bad+=1
        rows+=exrows.get(k,[])
        for r in rows:need(plain(r[0]),'s');voice[lg].append(plain(r[SCOL[lg]]) if lg!='ja' else plain(r[1])+'||'+plain(r[3]).replace(' ',''))
        sent[f'{lv}-{k}']=rows
        units.append({'name':u['topic'],'em':u['em'],'bc':BC[k%len(BC)],'color':COL[k%len(COL)],'words':words,'g':k})
        need(u['topic'],'u')
    C['units'][lv]=units;C['sent']=sent
    report.append(f'{lg} {lv}: {len(units)} lessons, {sum(len(u["words"]) for u in units)} words, {sum(len(sent[f"{lv}-{k}"]) for k in range(len(units)))} sentences ({bad} dropped)')
def build_b(lv,C):
    f=os.path.join(H,'ja','out',f'{lv}_units.json');syl=json.load(open(os.path.join(H,'ja','syllabus.json')))[lv]
    if not os.path.exists(f):report.append(f'ja {lv}: no output yet');return
    st=json.load(open(f))
    if len(st)<len(syl):report.append(f'ja {lv}: only {len(st)}/{len(syl)} units written, left out');return
    ids=nextid(C['words'],'ja');units=[];G=[];bad=0
    known={(w[2] or w[0])+'|'+w[0]:i for i,w in C['words'].items()}
    for k,u in enumerate(syl):
        res=st[str(k)];words=[]
        for key,mean in res.get('words') or []:
            kanji,kana=key.split('|');kana=kana.replace('～','');kanji=kanji.replace('～','')
            if key in known:words.append(known[key]);continue
            i=next(ids);en=mean.split(',')[0:2];en=', '.join(x.strip() for x in en)
            C['words'][i]=[kana,romaji(kana,False,keepou=en.startswith('to ')),kanji if kanji!=kana else '',en,wmeans(en,kanji,'ja')];known[key]=i;words.append(i)
        for x in res.get('extra') or []:
            kanji=x.get('ja') or '';kana=x.get('kana') or kanji;en=x.get('en') or ''
            if not kana or not en or (kanji+'|'+kana) in known:continue
            i=next(ids);C['words'][i]=[kana,romaji(kana,False,keepou=en.startswith('to ')),kanji if kanji!=kana else '',en,wmeans(en,kanji,'ja')];known[kanji+'|'+kana]=i;words.append(i)
        ex=[];rows=[]
        for s in res.get('examples') or []:
            r=jrow_b(s)
            if r:ex.append([plain(s['ja']),plain(s['kana']),r[2],s['en']]);rows.append(r)
            else:bad+=1
        for s in res.get('sentences') or []:
            r=jrow_b(s)
            if r:rows.append(r)
            else:bad+=1
        G.append([u[3],u[4],u[5],ex[:3]]);need(u[3],'g');need(u[5],'g');need(u[0],'u')
        for r in rows:need(plain(r[0]),'s');voice['ja'].append(plain(r[1]))
        C['sent'][f'{lv}-{k}']=rows
        units.append({'name':u[0],'em':u[1],'bc':BC[k%len(BC)],'color':COL[k%len(COL)],'words':words,'g':k})
    C['units'][lv]=units;C['grammar'][lv]=G
    report.append(f'ja {lv}: {len(units)} units, {sum(len(u["words"]) for u in units)} words, {sum(len(C["sent"][f"{lv}-{k}"]) for k in range(len(units)))} sentences ({bad} dropped)')
NEW={}
for lg,C in base.items():
    C=json.loads(json.dumps(C))
    for lv in ['A1','A2']:build_a(lg,lv,C)
    if lg=='ja':
        for lv in ['B1','B2']:build_b(lv,C)
    # everything that is shown as a meaning needs its translation
    for lv,gs in C['grammar'].items():
        for g in gs:
            need(g[0],'g');need(g[2],'g')
            for e in g[3]:need(plain(e[0] if lg=='en' else e[3]),'s')
    for rows in C['sent'].values():
        for r in rows:need(plain(r[0]),'s')
    NEW[lg]=C
print('\n'.join(report))
old=json.load(open(os.path.join(H,'strings.json')))
have={x[0] for x in old};add=[x for x in strings if x[0] not in have]
json.dump(old+add,open(os.path.join(H,'strings.json'),'w'),ensure_ascii=False,indent=0)
print(f'strings: {len(old)} before, {len(add)} new')
json.dump(voice,open('/tmp/w/voice_new.json','w'),ensure_ascii=False)
if '--write' in sys.argv:
    write_app(os.path.join(ROOT,'app','index.html'),NEW);write_site(os.path.join(ROOT,'index.html'),NEW);print('written')
    vf=os.path.join(ROOT,'tools','voice','voice_texts.json');vt=json.load(open(vf,encoding='utf-8'));n=0
    for lg,lines in voice.items():
        have=set(vt.setdefault(lg,[]))
        for x in lines:
            if x and x not in have:vt[lg].append(x);have.add(x);n+=1
    json.dump(vt,open(vf,'w',encoding='utf-8'),ensure_ascii=False,indent=0);print('voice lines added:',n)
