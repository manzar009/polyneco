# turn hand-written Japanese lessons (ja/hand/<lv>.txt: "kana|kanji|en" lines under "## n") into out/ja_<lv>.json units
import json,re,sys,os
H=os.path.dirname(os.path.abspath(__file__))
lv=sys.argv[1];txt=open(os.path.join(H,'ja','hand',lv+'.txt'),encoding='utf-8').read()
f=os.path.join(H,'out',f'ja_{lv}.json');st=json.load(open(f))
units={};cur=None;bad=0
for line in txt.splitlines():
    line=line.strip()
    if not line:continue
    if line.startswith('## '):cur=str(int(line[3:])-1);units[cur]={'sentences':[],'extra':[]};continue
    k,j,en=line.split('|')
    ok=lambda t:len(re.findall(r'\{[^{}]+\}',t))==1 and t.count('{')==1
    if not(ok(k) and ok(j)):print('BAD',line);bad+=1;continue
    units[cur]['sentences'].append({'t':k,'kanji':j,'en':en})
st['units']=units;json.dump(st,open(f,'w'),ensure_ascii=False,indent=1)
print(lv,len(units),'lessons',sum(len(u['sentences']) for u in units.values()),'sentences',bad,'bad')
