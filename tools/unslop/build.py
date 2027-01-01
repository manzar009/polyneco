#!/usr/bin/env python3
"""Polyneco unslop layer. One source per surface (app.css, site.css), split into story steps by '/* @step N Name */'.
  build.py ship  -> writes the plain CSS into app/index.html and index.html as <style id="unslop">
  build.py story <src.css>  -> prints the same rules scoped to html.s1..sN for the story videos
unslop by Damir Sokolovsky (@heydamir), CC BY 4.0."""
import re,sys,os
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(os.path.dirname(HERE))
def steps(src):
    parts=re.split(r'/\* @step (\d+) ([^*]+?) \*/',open(src,encoding='utf8').read())
    return [(int(parts[i]),parts[i+1].strip(),parts[i+2]) for i in range(1,len(parts),3)]
def split_rules(css):
    out=[];depth=0;buf=''
    for ch in css:
        buf+=ch
        if ch=='{':depth+=1
        elif ch=='}':
            depth-=1
            if depth==0:out.append(buf.strip());buf=''
    return out
def scope(sel,k):
    res=[]
    for s in sel.split(','):
        s=s.strip()
        if s.startswith(':root'):res.append('html.s%d'%k+s[5:])
        elif s.startswith('html'):res.append('html.s%d'%k+s[4:])
        else:res.append('html.s%d '%k+s)
    return ','.join(res)
def story(src):
    out=[]
    for k,name,css in steps(src):
        css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
        for r in split_rules(css):
            sel,body=r.split('{',1);out.append(scope(sel,k)+'{'+body)
    return '\n'.join(out)
def ship():
    for src,page in [('app.css','app/index.html'),('site.css','index.html')]:
        sp=os.path.join(HERE,src)
        if not os.path.exists(sp):continue
        css='\n'.join('/* %s */\n%s'%(name,c.strip()) for k,name,c in steps(sp))
        block='<style id="unslop">\n/* unslop pass: cozy, cheeky, snack-sized. Neko\'s warm kitchen, orange and cream, full color only where it means something\n   (levels, courses, Neko), the paw stamp marks where you are. Built from tools/unslop/%s.\n   Method: unslop by Damir Sokolovsky (@heydamir), CC BY 4.0. */\n%s\n</style>'%(src,css)
        p=os.path.join(ROOT,page);s=open(p,encoding='utf8').read()
        if '<style id="unslop">' in s:s=re.sub(r'<style id="unslop">.*?</style>',lambda m:block,s,count=1,flags=re.S)
        elif '<style id="concentric">' in s:
            i=s.index('</style>',s.index('<style id="concentric">'))+8;s=s[:i]+'\n'+block+s[i:]
        else:
            i=s.index('</head>');s=s[:i]+block+'\n'+s[i:]
        open(p,'w',encoding='utf8').write(s);print('wrote',page)
if __name__=='__main__':
    if sys.argv[1]=='ship':ship()
    else:print(story(sys.argv[2]))
