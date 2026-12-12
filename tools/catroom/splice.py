#!/usr/bin/env python3
# Puts the Cat Section into app/index.html: src/meow.js (as a plain function) + app-section.js,
# between the "Alpha 1: Cat Section" marker and the "Main shell with tabs" marker.
import os,re
here=os.path.dirname(os.path.abspath(__file__))
idx=os.path.join(here,'..','..','app','index.html')
s=open(idx,encoding='utf-8').read()
a=s.find('/* ===== Alpha 1: Cat Section');b=s.find('/* ===== Main shell with tabs')
assert a>0 and b>a
meow=open(os.path.join(here,'src','meow.js'),encoding='utf-8').read().replace('export function nekoMeow','function nekoMeow')
sec=open(os.path.join(here,'app-section.js'),encoding='utf-8').read()
head,rest=sec.split('\n',1)
s=s[:a]+head+'\n'+meow.strip()+'\n'+rest.rstrip()+'\n\n'+s[b:]
open(idx,'w',encoding='utf-8').write(s)
print('spliced',len(sec)+len(meow))
