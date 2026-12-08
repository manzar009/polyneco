import sys, csv, re, json, os, collections
exec(open('/tmp/build/wn.py').read())
import pykakasi
kks=pykakasi.kakasi()
def romaji(kana): return ''.join(x['hepburn'] for x in kks.convert(kana)).strip()
def hira(s): return ''.join(x['hira'] for x in kks.convert(s))
LV={5:'A1',4:'A2',3:'B1',2:'B2',1:'C1'}
OUT=sys.argv[1]
E=[]  # entries: dict(en,pos,ja,es,fr,de,ar,zh,lvl,src,topic)
# --- core
corekey={}; coreja={}
CORE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'core')
for fn in sorted(os.listdir(CORE)):
    topic=''
    for line in open(os.path.join(CORE,fn),encoding='utf8'):
        line=line.rstrip('\n')
        if not line: continue
        if line.startswith('#'): topic=line[1:].strip(); continue
        t=line.split('\t'); assert len(t)==9,(fn,line)
        en,pos,jw,jk,es,fr,de,ar,at=t
        e=dict(en=en,pos=pos,ja='%s|%s|%s'%(jw,jk,romaji(jk)),es=es,fr=fr,de=de,ar='%s|%s'%(ar,at),zh='',lvl='',src='c',topic=topic)
        E.append(e); corekey[re.sub(r'\s*\(.*\)','',en).lower()]=e
        coreja.setdefault(jw,e); coreja.setdefault(jk,e)
print('core',len(E))
# --- JLPT
jl={}  # expression -> (reading, meaning, level)
for n in [5,4,3,2,1]:
    for r in csv.DictReader(open('/tmp/dl/n%d.csv'%n,encoding='utf8')):
        ex=r['expression'].strip(); 
        if ex and ex not in jl: jl[ex]=(r['reading'].strip(),r['meaning'].strip(),LV[n])
jlread={v[0] for v in jl.values()}
def phrases(m):
    out=[]
    for p in re.split(r'[,;/]',re.sub(r'\([^)]*\)','',m)):
        p=p.strip().lower()
        p=re.sub(r'^(to|a|an|the) ','',p)
        if p: out.append(p)
    return out
jpidx=collections.defaultdict(list)
for k,v in omw.items():
    for w in v.get('ja',[]): jpidx[w].append(k)
def pick_ja(k):
    c=omw[k].get('ja',[])
    if not c: return ''
    def sc(w): return (0 if w in jl else 1, freq['ja'].get(w,99999), len(w))
    c=[w for w in c if w in jl or freq['ja'].get(w,99999)<30000]
    if not c: return ''
    w=min(c,key=sc)
    rd=jl[w][0] if w in jl else hira(w)
    return '%s|%s|%s'%(w,rd,romaji(rd))
used_syn=set(); njl=0; nlink=0
def sbest(k,l):
    c=[w for w in omw[k].get(l,[]) if rank(l,w)<50000 and len(w)>=2]
    return min(c,key=lambda w:rank(l,w)) if c else ''
for ex,(rd,mean,lv) in jl.items():
    if ex in coreja or (rd and rd==ex and rd in coreja):
        e=coreja.get(ex) or coreja.get(rd)
        if not e['lvl'] or e['lvl']>lv: e['lvl']=lv
        continue
    ps=phrases(mean)
    best_=None
    for k in jpidx.get(ex,[])+([] if rd==ex else []):
        el=[w.lower() for w in enlem[k]]
        s=sum(10 for p in ps if p in el) + sum(1 for p in ps for w in el if p!=w and (p in w.split() or w in p.split()))
        if s<10: continue
        rk=99
        for p in ps:
            for pos_ in 'nvar':
                if (p.replace(' ','_'),pos_) in idx and k in idx[(p.replace(' ','_'),pos_)][1]:
                    rk=min(rk,idx[(p.replace(' ','_'),pos_)][1].index(k))
        cand=(s,-rk)
        if best_ is None or cand>best_[0]: best_=(cand,k)
    e=dict(en=mean,pos='',ja='%s|%s|%s'%(ex,rd,romaji(rd or hira(ex))),es='',fr='',de='',ar='',zh='',lvl=lv,src='j',topic='')
    if best_:
        k=best_[1]; used_syn.add(k); nlink+=1
        e['pos']=k[-1]
        for l in ['es','fr','de','ar']: e[l]=sbest(k,l)
        e['zh']=best(k,'zh')
    E.append(e); njl+=1
print('jlpt',njl,'linked',nlink)
# --- English general
ng=0
STOP=set('the and for are but not you all any can had her was one our out has him his how its may new now old see two who boy did get let put say she too use pm am jan feb mar apr jun jul aug sep sept oct nov dec usa uk com www http html pdf faq etc inc ltd llc corp xxx sex porn gay'.split())
for rk,w in enumerate(open('/tmp/dl/g10k.txt').read().split()):
    if w in corekey or w in STOP or len(w)<3: continue
    cand=None
    for p in 'nvar':
        if (w,p) in idx:
            tc,offs=idx[(w,p)]
            if cand is None or tc>cand[0]: cand=(tc,offs[0],p)
    if not cand or cand[0]<3: continue
    k=cand[1]
    if k in used_syn: continue
    used_syn.add(k)
    e=dict(en='%s|%s'%(w,gloss.get(k,'')),pos=cand[2],ja=pick_ja(k),es=sbest(k,'es'),fr=sbest(k,'fr'),de=sbest(k,'de'),ar=sbest(k,'ar'),zh=best(k,'zh'),lvl='',src='w',topic='')
    if sum(1 for l in ['ja','es','fr','de','ar'] if e[l])<3: continue
    E.append(e); ng+=1
print('general',ng,'total',len(E))
E=[e for e in E if e['src']!='w']

# --- Gemini-written course meanings (tools/course/<lang>_words.json from the course thread)
GD='/home/user/polyneco/tools/course/'
def gload(l):
    try: return json.load(open(GD+'%s_words.json'%l,encoding='utf8'))
    except Exception: return {}
def clean(v): return (v or '').strip()
jw=gload('ja'); nfix=0
byja={}
for e in E:
    if e['src']=='j': byja[e['ja'].split('|')[0]]=e
for w,d in jw.items():
    e=byja.get(w)
    if not e: continue
    got=False
    for l in ['es','fr','de','ar','zh']:
        if clean(d.get(l)): e[l]=clean(d[l]); got=True
    if got: e['src']='g'; nfix+=1
print('gemini fixed japanese course words',nfix)
seen={l:set() for l in ['en','es','fr','de','ar']}
for e in E:
    for l in seen:
        v=e[l].split('|')[0].lower()
        if v: seen[l].add(re.sub(r'^(el|la|los|las|le|les|l\'|der|die|das) ','',v))
nadd=0
for C in ['es','fr','de','ar']:
    for w,d in gload(C).items():
        lem=clean(d.get('lemma') or w)
        key=re.sub(r'^(el|la|los|las|le|les|l\'|der|die|das) ','',lem.lower())
        if not lem or key in seen[C]: continue
        en=clean(d.get('en')); ja=clean(d.get('ja'))
        if not en: continue
        seen[C].add(key)
        e=dict(en=en,pos='',ja='',es='',fr='',de='',ar='',zh=clean(d.get('zh')),lvl='',src='g',topic='')
        if ja:
            rd=hira(ja); e['ja']='%s|%s|%s'%(ja,rd,romaji(rd))
        for l in ['es','fr','de','ar']:
            if l==C: e[l]=lem+('|'+clean(d.get('tr')) if l=='ar' and clean(d.get('tr')) else '')
            else: e[l]=clean(d.get(l))
        E.append(e); nadd+=1
print('gemini course words added',nadd)
os.makedirs(OUT,exist_ok=True)
meta={'n':len(E),'pos':[e['pos'] for e in E],'lvl':[e['lvl'] for e in E],'src':''.join(e['src'] for e in E),'topic':[e['topic'] for e in E]}
json.dump(meta,open(OUT+'/meta.json','w'),ensure_ascii=False,separators=(',',':'))
for l in ['en','ja','es','fr','de','ar','zh']:
    json.dump([e[l] for e in E],open(OUT+'/%s.json'%l,'w'),ensure_ascii=False,separators=(',',':'))
