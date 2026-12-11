# merge lane results tools/course15/trpart/<k>/<ui>.json into app/tr/<ui>.json and report coverage
import json,os,glob
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..','app','tr')
S=[x[0] for x in json.load(open(os.path.join(H,'strings.json')))]
for u in ['ja','zh','es','fr','de','ar']:
    f=os.path.join(R,u+'.json');d=json.load(open(f)) if os.path.exists(f) else {}
    for p in sorted(glob.glob(os.path.join(H,'trpart','*',u+'.json'))):d.update(json.load(open(p)))
    json.dump(d,open(f,'w'),ensure_ascii=False,separators=(',',':'))
    print(u,len(d),'entries;',sum(1 for s in S if s in d),'of',len(S),'strings')
