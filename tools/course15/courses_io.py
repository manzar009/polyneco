# read and write the course data inside app/index.html and index.html (website)
import json,re
D=json.JSONDecoder()
APP_KEYS={'ja':'const JPC_DATA=','es':'COURSES.es=','fr':'COURSES.fr=','de':'COURSES.de=','ar':'COURSES.ar=','en':'COURSES.en='}
def _span(s,marker):
    i=s.find(marker);assert i>=0,marker;j=i+len(marker)
    v,end=D.raw_decode(s,j);return j,end,v
def read_app(path):
    s=open(path,encoding='utf-8').read();return {k:_span(s,m)[2] for k,m in APP_KEYS.items()}
def write_app(path,C):
    s=open(path,encoding='utf-8').read()
    for k,m in APP_KEYS.items():
        j,end,_=_span(s,m);s=s[:j]+json.dumps(C[k],ensure_ascii=False,separators=(',',':'))+s[end:]
    open(path,'w',encoding='utf-8').write(s)
def _site_marker(s,k):
    m=re.search(r'(?:const COURSES=\{|,)'+k+r':(?=\{"words")',s);assert m,k;return m.end()
def read_site(path):
    s=open(path,encoding='utf-8').read();out={}
    for k in APP_KEYS:
        j=_site_marker(s,k);out[k]=D.raw_decode(s,j)[0]
    return out
def write_site(path,C):
    s=open(path,encoding='utf-8').read()
    for k in APP_KEYS:
        j=_site_marker(s,k);_,end=D.raw_decode(s,j);s=s[:j]+json.dumps(C[k],ensure_ascii=False,separators=(',',':'))+s[end:]
    open(path,'w',encoding='utf-8').write(s)
