# hand-written Japanese B1/B2 units (ja/hand/<lv>.txt) -> ja/out/<lv>_units.json (format of junits.mjs)
import json,re,sys,os,csv
H=os.path.dirname(os.path.abspath(__file__));lv=sys.argv[1]
order={'B1':['n3','n2','n4','n5','n1'],'B2':['n2','n3','n1','n4','n5']}[lv]
LEX={}
for n in order:
    for r in csv.DictReader(open(os.path.join(H,'ja','src',n+'.csv'),encoding='utf-8')):
        for e in r['expression'].split(';'):
            e=e.strip()
            if e and e not in LEX:LEX[e]=(r['expression']+'|'+r['reading'],r['meaning'])
ok=lambda t:len(re.findall(r'\{[^{}]+\}',t))==1 and t.count('{')==1 and t.count('}')==1
out={};cur=None;bad=0;miss=[]
for line in open(os.path.join(H,'ja','hand',lv+'.txt'),encoding='utf-8'):
    line=line.strip()
    if not line:continue
    if line.startswith('## '):cur=str(int(line[3:])-1);out[cur]={'words':[],'extra':[],'examples':[],'sentences':[]};continue
    tag,rest=line.split(': ',1)
    if tag=='W':
        for w in rest.split(','):
            w=w.strip()
            if w in LEX:out[cur]['words'].append(list(LEX[w]))
            else:miss.append(w)
        continue
    if tag=='X':
        j,k,en=rest.split('|');out[cur]['extra'].append({'ja':j,'kana':k,'en':en});continue
    j,k,en=rest.split('|')
    if not(ok(j) and ok(k)):print('BAD',cur,line);bad+=1;continue
    out[cur]['examples' if tag=='E' else 'sentences'].append({'ja':j,'kana':k,'en':en})
json.dump(out,open(os.path.join(H,'ja','out',lv+'_units.json'),'w'),ensure_ascii=False,indent=1)
print(lv,len(out),'units',sum(len(u['words']) for u in out.values()),'words',sum(len(u['examples'])+len(u['sentences']) for u in out.values()),'sentences',bad,'bad; not in lists:',miss)
