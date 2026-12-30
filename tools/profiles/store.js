/* ===== Profiles: every learner has their own save (source: tools/profiles) =====
   polyneco-profiles        the list of profiles and which one is open
   polyneco-save-<id>       that profile's progress
   polyneco-save-<id>-bak   how it was when the app last opened, used if the save is damaged
   These names never change between versions. That is what keeps progress after an update. */
const PF_IDX='polyneco-profiles',PF_PRE='polyneco-save-';
const PF={idx:null,id:'',off:false,ready:false,warned:false,first:null,last:null,
 read(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},
 write(k,v){localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))},
 newId(){return 'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)},
 entry(){return this.idx.list.find(p=>p.id===this.id)},
 /* the list is lost but the saves are there: build it again from them */
 rebuild(){const list=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k.startsWith(PF_PRE))continue;
   const id=k.slice(PF_PRE.length).replace(/-(bak|bad)$/,'');if(list.some(p=>p.id===id))continue;const s=this.read(PF_PRE+id)||this.read(PF_PRE+id+'-bak');if(s)list.push(Object.assign({id},this.summary(s)))}
  return list},
 summary(s){return {name:s.guest?'':s.name||'',coat:s.coat||'black',lang:s.lang||'ja',fish:s.coins||0,on:!!s.onboarded,named:!!s.named,at:s.dayKey||''}},
 load(){try{
   let ix=this.read(PF_IDX);if(!ix||!Array.isArray(ix.list)||!ix.list.length)ix={v:1,active:'',list:this.rebuild()};
   if(!ix.list.length){/* first time with profiles: the progress already on this phone becomes the first profile */
    let old=null;for(let v=12;v>=2&&!old;v--)old=this.read('polyneco-v'+v);
    const id=this.newId();if(old)this.write(PF_PRE+id,old);
    if(old&&!old.onboarded&&Object.keys(old.prog||{}).length){old.onboarded=true;this.write(PF_PRE+id,old);ix.out=true}
    ix.list=[Object.assign({id},this.summary(old||{}))]}
   if(!ix.list.some(p=>p.id===ix.active))ix.active=ix.list[0].id;
   this.idx=ix;this.id=ix.active;this.write(PF_IDX,ix);
   const k=PF_PRE+this.id,raw=localStorage.getItem(k);let s=this.read(k);
   if(s&&typeof s==='object')try{this.write(k+'-bak',raw)}catch(e){}
   else{if(raw)try{this.write(k+'-bad',raw)}catch(e){}s=this.read(k+'-bak')}
   this.first=s&&{prog:JSON.parse(JSON.stringify(s.prog||{})),kana:!!s.kanaV1,lv:s.jpcLv||[]};
   return s||{}
  }catch(e){this.idx=this.idx||{v:1,active:'tmp',list:[{id:'tmp',name:'',coat:'black',lang:'ja'}]};this.id=this.idx.active;return {}}},
 save(){if(this.off)return;
  const k=PF_PRE+this.id;if(this.ready){pfNames();this.merge(k)}
  const raw=JSON.stringify(S);
  try{localStorage.setItem(k,raw)}catch(e){try{localStorage.removeItem(k+'-bak');localStorage.setItem(k,raw)}catch(e2){if(this.ready&&!this.warned){this.warned=true;toast('This phone is out of space, so new progress is not being saved',5000)}return}}
  this.last=raw;
  const me=this.entry(),n=this.summary(S);
  if(me&&Object.keys(n).some(x=>me[x]!==n[x]))try{const ix=this.read(PF_IDX)||this.idx,e=ix.list.find(p=>p.id===this.id);if(e){Object.assign(e,n);this.idx=ix;this.write(PF_IDX,ix)}}catch(e){}},
 /* another tab saved this profile since we last looked: keep what changed here, take the rest from there */
 merge(k){let now=null;try{now=localStorage.getItem(k)}catch(e){}if(!now||!this.last||now===this.last)return;
  try{const base=JSON.parse(this.last),there=JSON.parse(now),same=x=>JSON.stringify(S[x])===JSON.stringify(base[x]),
    units=['prog','pn','kept','recent','pos'],unitsSame=units.every(same);
   for(const x in there)if(units.includes(x)?unitsSame:same(x))S[x]=there[x];
   this.last=now;this.off=true;pfCourses()}catch(e){}finally{this.off=false}},
 setIdx(f){const ix=this.read(PF_IDX)||this.idx;f(ix);this.idx=ix;try{this.write(PF_IDX,ix)}catch(e){}},
 restart(){this.off=true;location.reload()},
 drop(id){const s=this.read(PF_PRE+id);((s&&s.myPosts)||[]).forEach(p=>{if(p.mid)localStorage.removeItem('polyneco-media-'+p.mid)});
  ['','-bak','-bad'].forEach(x=>localStorage.removeItem(PF_PRE+id+x));this.setIdx(ix=>{ix.list=ix.list.filter(p=>p.id!==id)})},
 open(id){save();this.off=true;const me=this.entry();if(id!==this.id&&me&&!me.on&&!me.named)this.drop(this.id);
  this.setIdx(ix=>{ix.active=id;ix.out=false});this.restart()},
 add(s){const id=this.newId();this.write(PF_PRE+id,s);this.setIdx(ix=>{ix.list.push(Object.assign({id},this.summary(s)))});return id}};
