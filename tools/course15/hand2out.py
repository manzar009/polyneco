# turn hand-written Japanese lessons (ja/hand/<lv>.txt: "kana|kanji|en" lines under "## n") into out/ja_<lv>.json units
import json,re,sys,os
H=os.path.dirname(os.path.abspath(__file__))
lv=sys.argv[1];txt=open(os.path.join(H,'ja','hand',lv+'.txt'),encoding='utf-8').read()
f=os.path.join(H,'out',f'ja_{lv}.json');st=json.load(open(f))
units={};cur=None;bad=0;groups={};miss=[]
P=json.load(open(os.path.join(H,'plan',f'ja_{lv}.json')));BYK={}
for w in P['words']:
    for k in (w[3],w[1]):
        if k and k not in BYK:BYK[k]=w[0]
for pf in [os.path.join(H,'plan','ja_A1.json')]:
    for w in json.load(open(pf))['words']:
        for k in (w[3],w[1]):
            if k and k not in BYK:BYK[k]=w[0]
V='/mnt/project-files/polyneco-build/v15/courses_v14.json'
if os.path.exists(V):
    for i,w in json.load(open(V))['ja']['words'].items():
        for k in (w[2],w[0]):
            if k and k not in BYK:BYK[k]=i
for line in txt.splitlines():
    line=line.strip()
    if not line:continue
    if line.startswith('## '):cur=str(int(line[3:])-1);units[cur]={'sentences':[],'extra':[]};continue
    if line.startswith('W: '):
        for w in line[3:].split(','):
            w=w.strip()
            if w in BYK:groups.setdefault(int(cur),[]).append(BYK[w])
            else:miss.append(w)
        continue
    if line.startswith('X: '):
        j,k,en=line[3:].split('|');units[cur]['extra'].append({'w':j,'tr':k,'kanji':j if j!=k else '','en':en});continue
    k,j,en=line.split('|')
    ok=lambda t:len(re.findall(r'\{[^{}]+\}',t))==1 and t.count('{')==1
    if not(ok(k) and ok(j)):print('BAD',line);bad+=1;continue
    units[cur]['sentences'].append({'t':k,'kanji':j,'en':en})
st['units']=units
if groups:
    used=set();st['groups']=[[i for i in groups.get(n,[]) if not(i in used or used.add(i))] for n in range(len(units))]
json.dump(st,open(f,'w'),ensure_ascii=False,indent=1)
print(lv,len(units),'lessons',sum(len(u['sentences']) for u in units.values()),'sentences',bad,'bad; not in plan:',miss)
