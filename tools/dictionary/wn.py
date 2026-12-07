import re, csv, collections, json, sys, unicodedata
D='/tmp/dl/'
POSM={'noun':'n','verb':'v','adj':'a','adv':'r'}
idx={}  # (lemma,pos)->(tagcnt,[offs])
for f,p in POSM.items():
    for line in open(D+'wordnet/index.'+f,encoding='latin1'):
        if line.startswith(' '): continue
        t=line.split(); lem=t[0]; pc=int(t[3]); sc=int(t[4+pc]); tc=int(t[5+pc]); offs=t[6+pc:]
        idx[(lem,p)]=(tc,[o+'-'+p for o in offs])
gloss={}; enlem=collections.defaultdict(list)
for f,p in POSM.items():
    for line in open(D+'wordnet/data.'+f,encoding='latin1'):
        if line.startswith(' '): continue
        a,g=line.split('|',1); t=a.split(); off=t[0]; wc=int(t[3],16)
        ws=[t[4+2*i] for i in range(wc)]
        k=off+'-'+p; gloss[k]=g.strip().split(';')[0].strip(); enlem[k]=[re.sub(r'\(.*\)','',w).replace('_',' ') for w in ws]
omw=collections.defaultdict(lambda: collections.defaultdict(list))
for lang,path,tag in [('ja','jpn/wn-data-jpn','jpn:lemma'),('es','mcr/wn-data-spa','lemma'),('fr','fra/wn-data-fra','fra:lemma'),('ar','arb/wn-data-arb','arb:lemma'),('zh','cow/wn-data-cmn','cmn:lemma')]:
    for line in open(D+'omw-1.4/'+path+'.tab',encoding='utf8'):
        t=line.rstrip('\n').split('\t')
        if len(t)==3 and t[1]==tag:
            k=t[0].replace('-s','-a'); w=t[2].replace('_',' ').strip()
            if w and w not in omw[k][lang]: omw[k][lang].append(w)
ili={}
for line in open(D+'ili-pwn30.tab'):
    a,b=line.split(); ili[a]=b.replace('-s','-a')
ss={}; 
for m in re.finditer(r'<Synset id="([^"]+)" ili="([^"]*)"',open(D+'odenet.xml',encoding='utf8').read()):
    if m.group(2) in ili: ss[m.group(1)]=ili[m.group(2)]
cur=None
for line in open(D+'odenet.xml',encoding='utf8'):
    m=re.search(r'writtenForm="([^"]+)"',line)
    if m: cur=m.group(1); continue
    m=re.search(r'<Sense [^>]*synset="([^"]+)"',line)
    if m and cur and m.group(1) in ss:
        k=ss[m.group(1)]
        if cur not in omw[k]['de']: omw[k]['de'].append(cur)
def strip_ar(s): return re.sub(r'[ً-ْٰـ]','',s)
freq={}
for l in ['en','ja','es','fr','de','ar']:
    r={}
    for i,line in enumerate(open(D+'fw_%s.txt'%l,encoding='utf8')):
        w=line.split(' ')[0]
        if w not in r: r[w]=i
    freq[l]=r
def rank(l,w):
    k=w.lower()
    if l=='ar': k=strip_ar(w)
    if l=='de': k=w.lower()
    r=freq.get(l,{}).get(k)
    if r is None:
        r=60000+ (5000 if ' ' in w else 0)+len(w)
    return r
def best(k,l):
    c=omw[k].get(l,[])
    if not c: return ''
    return min(c,key=lambda w:(rank(l,w),c.index(w)))
