#!/usr/bin/env python3
"""Builds the Chinese course from the text files in this folder and writes it into alpha/.

  python3 tools/course/zh/build.py <hanzi-writer-data folder> [--report]

Needs: pip install pypinyin, and `npm pack hanzi-writer-data` unpacked for the stroke order.
Writes: the COURSES.zh, STORY_ZH and ZH_STROKES lines of alpha/index.html, and alpha/tr/*.json.
"""
import json,re,sys,os
from pypinyin import pinyin,Style,load_phrases_dict
D=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(D+'/../../..')
UI=['ja','es','fr','de','ar']
html=open(R+'/alpha/index.html',encoding='utf-8').read()
def crs(name):
    return json.loads(re.search(r'^COURSES\.%s=(\{.*?\});?$'%name,html,re.M).group(1))
C={k:crs(k) for k in('en','es','fr','de','ar')}
TR={k:json.load(open(f'{R}/alpha/tr/{k}.json',encoding='utf-8')) for k in UI+['zh']}

# ---- pinyin: one reading per word; the overrides are words pypinyin reads differently here
OV=dict(l.rstrip('\n').split('=',1) for l in open(D+'/pinyin.txt',encoding='utf-8') if '=' in l and l[0]!='/')
PUN=str.maketrans({'，':',','。':'.','？':'?','！':'!','、':',','：':':','；':';','“':'"','”':'"','—':'—'})
HAN=re.compile(r'[一-鿿]+')
NAMES=dict(x.split('=') for x in '''小雨=Xiǎoyǔ 李明=Lǐmíng 乐乐=Lèlè 安娜=Ānnà 小梅=Xiǎoméi 北京=Běijīng 中国=Zhōngguó 小健=Xiǎojiàn 小山=Xiǎoshān 小雪=Xiǎoxuě 伦敦=Lúndūn 牛津=Niújīn 开罗=Kāiluó 日本=Rìběn 美国=Měiguó 英国=Yīngguó
英语=Yīngyǔ 汉语=Hànyǔ 日语=Rìyǔ 中文=Zhōngwén 德语=Déyǔ 春节=Chūnjié 中秋节=Zhōngqiūjié 微信=Wēixìn'''.split())
def pw(w):
    """pinyin of one word"""
    if w in NAMES:return NAMES[w]
    if w in OV:return OV[w]
    s=[x[0] for x in pinyin(w,style=Style.TONE,neutral_tone_with_five=False)]
    o=''
    for x in s:
        if o and re.match('[aoeāáǎàōóǒòēéěè]',x):o+='’'
        o+=x
    return o
T4=re.compile('[àèìòùǜ]');T0=re.compile('[āáǎēéěīíǐōóǒūúǔǖǘǚ]')
def first4(w):
    """does the next word start with a 4th tone?"""
    for c in w:
        if T4.match(c):return True
        if T0.match(c):return False
    return False
def sandhi(h,w):
    """h: the words in characters, w: their pinyin. Tone changes of a single 一 and 不 as they are said;
    得 is děi only before a main verb, and 过 after a verb is the neutral guo"""
    bare=[re.sub(r'[^一-鿿]','',x) for x in h]
    for i,x in enumerate(bare):
        n=w[i+1] if i+1<len(w) else '';p=bare[i-1] if i else ''
        if x=='不' and first4(n):w[i]=w[i].replace('bù','bú')
        elif x=='一' and n:w[i]=w[i].replace('yī','yí' if first4(n) or bare[i+1]=='个' else 'yì')
        elif x=='个' and p in('这','那','哪'):w[i]=w[i].replace('gè','ge')
        elif x=='得' and p not in('我','现在','你'):w[i]=w[i].replace('děi','de')
        elif x=='过' and p in('做','看','去','吃'):w[i]=w[i].replace('guò','guo')
    return re.sub(r'(zhè|nà|nǎ) ge',r'\1ge',' '.join(w))
TOK={} # pinyin of each word of a sentence, in order
def spy(seg):
    """pinyin of a sentence written with spaces between the words"""
    out=[]
    for t in re.sub(r'[{}]','',seg).split():
        out.append(HAN.sub(lambda m:pw(m.group(0)),t))
    toks=re.sub(r'[{}]','',seg).split();s=sandhi(toks,out).translate(PUN)
    TOK[seg]=[re.sub(r'[^\w’]','',x) for x in out]
    # quotes: opening sticks to the next word, closing to the previous one
    n=[0]
    def q(m):n[0]+=1;return ' “' if n[0]%2 else '” '
    s=re.sub(r'\s*"\s*',q,s);s=re.sub(r'\s+([,.?!:])',r'\1',s);s=re.sub(r'\s+',' ',s).strip()
    s=re.sub(r'(^|[.?!]\s*[“]?|[.?!]” “|: “|— |^“)(\w)',lambda m:m.group(1)+m.group(2).upper(),s)
    return s
plain=lambda s:re.sub(r'[\s{}]','',s)
def onegap(s):
    i=s.find('}');return s if i<0 else s[:i+1]+re.sub(r'[{}]','',s[i+1:])

# ---- meanings from the other courses
EN={w[0].lower():w for w in C['en']['words'].values()}
OT={}
for lg in('de','es','fr','ar'):
    for w in C[lg]['words'].values():
        for k in re.split(r'[,;] ',w[3]):OT.setdefault(k.strip().lower(),{}).setdefault(lg,w)
WEAK=[]
def mean(g):
    m=re.match(r'^(.*?)\{(.*)\}$',g)
    if m:return m.group(1),dict(zip(UI,[x.strip() for x in m.group(2).split(';')]))
    en,_,k=g.partition('@');k=(k or re.sub(r'^to ','',en)).lower()
    # every course that knows this meaning has a say: the most common translation wins, then the shortest
    vote={}
    for lg,w in OT.get(k,{}).items():
        vote.setdefault(lg,[]).append(w[0])
        for a,b in w[4].items():vote.setdefault(a,[]).append(b)
    if k in EN:
        for a,b in EN[k][4].items():vote.setdefault(a,[]).append(b)
    norm=lambda x:re.sub(r'[\u064b-\u0652]','',x).lower()
    t={a:max(v,key=lambda x:(sum(norm(x)==norm(y) for y in v),-len(x))) for a,v in vote.items()}
    WEAK.append((en,[a for a in UI if a in t and (len(t[a])>22 or len(vote[a])<2)]))
    return en,{a:t[a] for a in UI if t.get(a)}

FIX={l.split('|')[0]:dict(zip(UI,l.strip().split('|')[1:])) for l in open(D+'/meanings.txt',encoding='utf-8') if l[0]!='/'}
words,units,sent,gram={}, {}, {}, {};byw={};n=0
for lv,f,src in(('A1','a1.txt','de'),('A2','a2.txt','de')):
    cur=None
    for l in open(f'{D}/{f}',encoding='utf-8'):
        l=l.strip()
        if not l:continue
        if l.startswith('# '):cur=int(l[2:]);units.setdefault(lv,[]).append(None);sent[f'{lv}-{cur}']=[];stars=[];gram.setdefault(lv,[]).append(stars);continue
        if l.startswith('w '):
            ids=[]
            for x in l[2:].split('; '):
                z,g=x.split('=',1);z=z.strip()
                if z in byw:ids.append(byw[z]);continue
                n+=1;i=f'zh{n}';en,t=mean(g);t=FIX.get(z,t);words[i]=[z,pw(z),'',en,t];byw[z]=i;ids.append(i)
            u=C[src]['units'][lv][cur];units[lv][cur]=dict(name=u['name'],em=u['em'],bc=u['bc'],color=u['color'],words=ids,g=cur);continue
        star=l[0]=='*';en,z=l.lstrip('* ').split('|');z=onegap(z.strip())
        row=[en,'','','','','','',z,spy(z),'|'.join(TOK[z])];sent[f'{lv}-{cur}'].append(row)
        if star:stars.append([plain(z),plain(z),spy(z),en])
U2=['Festivals','Making plans','Comparing things','Rules and advice','Problems','Feelings and opinions','Our planet','City and countryside','Dreams and plans','Telling a story']
E2=['🎆','📅','⚖️','📋','🔧','💭','🌏','🌾','🌠','📖']
for k,(a,b) in enumerate(zip(U2,E2)):units['A2'][20+k].update(name=a,em=b)

# ---- grammar
T={l.split('|')[0]:l.strip().split('|')[1:] for l in open(D+'/titles.txt',encoding='utf-8')}
add={k:{} for k in UI}
def addtr(en,vals):
    for k,v in zip(UI,vals):
        if en not in TR[k] or en in OWN:add[k][en]=v
OWN=set(T)
lv=None;i=0
for l in open(D+'/grammar.txt',encoding='utf-8'):
    l=l.strip()
    if l in('A1','A2'):lv=l;i=0;continue
    title,pat,note,*nt=l.split('|');ex=gram[lv][i];assert len(ex)==3,(lv,i,len(ex))
    gram[lv][i]=[title,pat,note,ex[:3]];OWN.add(note);addtr(note,nt)
    if title in T:addtr(title,T[title])
    else:assert title in TR['de'],title
    i+=1
for l in open(D+'/tr_new.txt',encoding='utf-8'):
    en,*v=l.strip().split('|');OWN.add(en);addtr(en,v)
for l in open(D+'/names.txt',encoding='utf-8'):
    en,*v=l.strip().split('|');OWN.add(en);addtr(en,v)
assert not set(FIX)-set(byw),set(FIX)-set(byw)
course=dict(words=words,units=units,sent=sent,grammar=gram)

# ---- stories
gl={}
for l in open(D+'/gloss.txt',encoding='utf-8'):
    if '=' in l:
        z,e=l.strip().split('=',1)
        gl[z]=e
stories=[];seg={}
for l in open(D+'/stories.txt',encoding='utf-8'):
    l=l.strip()
    if l[0]=='@':
        a,t,z,sc,mo=l[2:].split('|');lv,i,coat,col=a.split()
        stories.append(dict(level=lv,id=i,coat=coat,color=col,title=dict(en=t,zh=plain(z)),scenes=sc.split(','),moods=mo.split(','),pages=dict(zh=[[]],en=[[]])));continue
    p=stories[-1]['pages']
    if l=='-':p['zh'].append([]);p['en'].append([]);continue
    z,e=l.split('|');z=re.sub(r'([“])\s+',r'\1',z).replace(' ”','”')
    p['zh'][-1].append(re.sub(r'\s*([“”])\s*',r'\1',z));p['en'][-1].append(e)
for s in stories:assert [len(x) for x in s['pages']['zh']]==[4]*6==[len(x) for x in s['pages']['en']],s['id']
gloss={}
for z,e in gl.items():
    if z not in byw:gloss[z]=[pw(z),e]
for z,i in byw.items():w=words[i];gloss[z]=[w[1],w[3],w[4]]
used=set()
for s in stories:
    for p in s['pages']['zh']:
        for x in p:used|={HAN.search(t).group(0) for t in re.split(r'[\s“”]',x) if HAN.search(t)}
assert not used-set(gloss),used-set(gloss)

# ---- one reading for each character (the character page and its voice clip)
CH=dict(x.split('=') for x in '子=zǐ 乐=lè 行=xíng 匙=chí'.split())
chars={}
for w in words.values():
    for c,p in zip(w[0],[x[0] for x in pinyin(w[0],style=Style.TONE)]):
        chars.setdefault(c,p if T0.search(p) or T4.search(p) else pinyin(c,style=Style.TONE)[0][0])
for w in words.values():
    if len(w[0])==1:chars[w[0]]=w[1]
chars.update(CH)

# ---- stroke order: centre lines from Make Me a Hanzi (simplified forms), scaled to the 109 box the app draws in
need=set(c for w in words.values() for c in w[0] if HAN.match(c))|set('一二三四五六七八九十')
hw=next((a for a in sys.argv[1:] if not a.startswith('--')),None)
def path(m):
    P=[((x)*109/1024,(900-y)*109/1024) for x,y in m];f=lambda p:'%.1f,%.1f'%p
    if len(P)==2:return 'M'+f(P[0])+'L'+f(P[1])
    d='M'+f(P[0])
    for a in range(1,len(P)-1):
        q=P[a];e=P[a+1] if a==len(P)-2 else ((P[a][0]+P[a+1][0])/2,(P[a][1]+P[a+1][1])/2);d+='Q'+f(q)+' '+f(e)
    return d
strokes={}
if hw:
    for c in sorted(need):
        p=f'{hw}/{c}.json'
        if os.path.exists(p):strokes[c]=[path(m) for m in json.load(open(p))['medians']]
        else:print('no strokes',c)
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
if '--report' in sys.argv:
    with open('/tmp/words.tsv','w') as f:
        for w in words.values():f.write('\t'.join([w[0],w[1],w[3]]+[w[4].get(k,'-') for k in UI])+'\n')
    with open('/tmp/py.txt','w') as f:
        for k,v in sent.items():
            for r in v:f.write(f'{r[7]}\t{r[8]}\n')
        for s in stories:
            for p in s['pages']['zh']:
                for x in p:f.write(f'{x}\t{spy(x)}\n')
    json.dump(dict(words={w[0]:w[1] for w in words.values()},sents=[plain(r[7]) for v in sent.values() for r in v],stories=[plain(x) for s in stories for p in s['pages']['zh'] for x in p],gloss={k:v[0] for k,v in gloss.items()},chars=chars),open('/tmp/voice_in.json','w'),ensure_ascii=False)
    json.dump(dict(WEAK),open('/tmp/weak.json','w'))
    print(len(words),'words',sum(map(len,sent.values())),'sentences',len(strokes),'characters',{k:len(v) for k,v in add.items()});sys.exit()
def put(name,line):
    """replace the line that starts with `name=`"""
    global html
    a=html.index('\n'+name+'=')+1;b=html.index('\n',a);html=html[:a]+line+html[b:]
put('COURSES.zh','COURSES.zh='+J(course)+';')
put('const STORY_ZH','const STORY_ZH='+J(dict(stories=stories,gloss=gloss,chars={c:p for c,p in chars.items() if HAN.match(c)}))+';')
put('const ZH_STROKES','const ZH_STROKES='+J(strokes)+';')
open(R+'/alpha/index.html','w',encoding='utf-8').write(html)
for k in UI:
    TR[k].update(add[k]);p=f'{R}/alpha/tr/{k}.json'
    open(p,'w',encoding='utf-8').write(json.dumps(TR[k],ensure_ascii=False,separators=(',',':')))
# ---- the big dictionary had no Chinese for its everyday words
p=R+'/alpha/dict/zh.json';src=json.load(open(R+'/alpha/dict/meta.json',encoding='utf-8'))['src'];Z=json.load(open(p,encoding='utf-8'))
ev=[x for l in open(D+'/everyday.txt',encoding='utf-8') for x in l.strip().split(';')];at=[i for i,x in enumerate(src) if x=='c'];assert len(ev)==len(at)
for i,x in zip(at,ev):Z[i]=x
open(p,'w',encoding='utf-8').write(json.dumps(Z,ensure_ascii=False,separators=(',',':')))
print('ok',len(words),'words',len(strokes),'characters')
