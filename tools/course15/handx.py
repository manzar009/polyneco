# hand-written lessons for es/fr/de/ar/en (ja/hand is separate): <lg>/hand/<lv>.txt
#   ## n            lesson number (1-based, same order as plan/<lg>_<lv>.json units)
#   W: word=meaning; word=meaning[=translit] ...   words taught in the lesson
#   sentence with one {gap}|English meaning        (English course: just the sentence)
# -> out/<lg>_<lv>.json {groups, units:{n:{sentences:[{t,en}], extra:[{w,tr,en}]}}}
import json,re,sys,os,unicodedata
H=os.path.dirname(os.path.abspath(__file__));lg,lv=sys.argv[1],sys.argv[2]
DIA=re.compile('[\u064B-\u0652\u0670\u0640]')
norm=lambda w:unicodedata.normalize('NFC',re.sub(r'^ال','',DIA.sub('',w.strip().lower()).replace('أ','ا').replace('إ','ا').replace('آ','ا'))) if re.search('[\u0600-\u06FF]',w) else unicodedata.normalize('NFC',re.sub(r'^(el|la|los|las|le|la|l\'|les|der|die|das|the|a|an|un|une|ال)\s*','',w.strip().lower()))
BY={}
def add(i,w,full=True):
    for k in ([w.strip().lower(),norm(w)] if full else [norm(w)]):
        if k and k not in BY:BY[k]=i
for lvl in ['A1','A2']:
    p=os.path.join(H,'plan',f'{lg}_{lvl}.json')
    if os.path.exists(p):
        for w in json.load(open(p))['words']:add(w[0],w[1])
V='/mnt/project-files/polyneco-build/v15/courses_v14.json'
for i,w in json.load(open(V))[lg]['words'].items():add(i,w[0])
units={};groups={};cur=None;bad=0;new=0;used=set()
for line in open(os.path.join(H,lg,'hand',lv+'.txt'),encoding='utf-8'):
    line=line.strip()
    if not line:continue
    if line.startswith('## '):cur=int(line[3:])-1;units[str(cur)]={'sentences':[],'extra':[]};groups[cur]=[];continue
    if line.startswith('W: '):
        for x in line[3:].split(';'):
            x=x.strip()
            if not x:continue
            parts=x.split('=');w=parts[0].strip();en=parts[1].strip() if len(parts)>1 else '';tr=parts[2].strip() if len(parts)>2 else ''
            i=BY.get(w.lower()) or BY.get(norm(w))
            if i and i not in used:groups[cur].append(i);used.add(i)
            elif not i:units[str(cur)]['extra'].append({'w':w,'tr':tr,'en':en});new+=1
        continue
    t,en=(line.rsplit('|',1)+[''])[:2] if '|' in line else (line,line)
    if lg=='en':en=t
    if not(len(re.findall(r'\{[^{}]+\}',t))==1 and t.count('{')==1):print('BAD',line);bad+=1;continue
    units[str(cur)]['sentences'].append({'t':t.strip(),'en':en.strip()})
f=os.path.join(H,'out',f'hand_{lg}_{lv}.json');st={}
st['units']=units;st['groups']=[groups.get(n,[]) for n in range(len(units))]
json.dump(st,open(f,'w'),ensure_ascii=False,indent=1)
print(lg,lv,len(units),'lessons',sum(len(u['sentences']) for u in units.values()),'sentences',sum(len(g) for g in groups.values()),'known words',new,'new words',bad,'bad')
