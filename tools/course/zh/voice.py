#!/usr/bin/env python3
"""Makes the Chinese voice clips (alpha/audio/open/zh/*.mp3) with free, offline models, and checks each one by listening back.

  python3 tools/course/zh/build.py <hanzi-writer-data folder> --report      # lists the texts in /tmp/voice_in.json
  python3 tools/course/zh/voice.py <kokoro-multi-lang-v1_1> <sense-voice> <work folder> [part parts]
  python3 tools/course/zh/voice.py --pack <work folder>                     # once every part is done

Voice: Kokoro 82M v1.1 zh, speaker zf_001 (Apache 2.0). Check: SenseVoice small. Both run through sherpa-onnx
(pip install sherpa-onnx pypinyin soundfile numpy; models on the sherpa-onnx releases page). Packing needs ffmpeg.
Clips that exist in the work folder are kept, so a run can be stopped and continued. A clip is named after its text:
the app looks up vhash(text).
"""
import sys,os,re,json,glob,subprocess,unicodedata
from concurrent.futures import ThreadPoolExecutor
from collections import Counter,defaultdict
D=os.path.dirname(os.path.abspath(__file__));OUT=os.path.abspath(D+'/../../../alpha/audio/open')
TONES=dict(x.split('=') for x in '妈=mā 麻=má 马=mǎ 骂=mà 诗=shī 十=shí 使=shǐ 是=shì 汤=tāng 糖=táng 躺=tǎng 烫=tàng'.split())
def vhash(s):
    k=''.join(c for c in unicodedata.normalize('NFC',s).lower() if not(c.isspace() or unicodedata.category(c)[0] in 'PS'))
    h=0x811c9dc5
    for b in k.encode():h=((h^b)*0x01000193)&0xffffffff
    return '%08x'%h
def texts():
    """{text: (kind, pinyin)}; c = one character, w = word, s = sentence"""
    V=json.load(open('/tmp/voice_in.json'));ch={**V['chars'],**TONES}
    T={k:('c',v) for k,v in ch.items()}
    for k,v in [*V['gloss'].items(),*V['words'].items()]:
        if len(k)>1:T[k]=('w',v)
    for x in V['sents']+V['stories']:T[x]=('s','')
    return T
if sys.argv[1]=='--pack':
    W=sys.argv[2];T=texts();os.makedirs(OUT+'/zh',exist_ok=True);miss=[x for x in T if not os.path.exists(f'{W}/{vhash(x)}.wav')]
    def enc(x):
        h=vhash(x);subprocess.run(['ffmpeg','-v','error','-y','-i',f'{W}/{h}.wav','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','32k',f'{OUT}/zh/{h}.mp3'],check=True);return h
    with ThreadPoolExecutor(4) as p:hs=sorted(set(p.map(enc,[x for x in T if x not in miss])))
    json.dump(hs,open(OUT+'/zh.json','w'),separators=(',',':'));print(len(hs),'clips; missing:',miss);sys.exit()
import numpy as np,soundfile as sf,sherpa_onnx
from pypinyin import pinyin,lazy_pinyin,Style
K,A,W=[x.rstrip('/')+'/' for x in sys.argv[1:4]];n,N=(map(int,sys.argv[4:6]) if len(sys.argv)>5 else (0,1))
T=texts();os.makedirs(W,exist_ok=True)
# the model reads some single characters with another reading (长, 得, 只): give those the sound of a character that has the right one
lex={}
for l in open(K+'lexicon-zh.txt',encoding='utf-8'):
    a=l.rstrip('\n').split(' ');lex.setdefault(a[0],' '.join(a[1:]))
M=defaultdict(Counter)
for c,p in lex.items():
    if len(c)==1:
        r=pinyin(c,heteronym=True,style=Style.TONE)[0]
        if len(r)==1:M[r[0]][p]+=1
fix={c:M[p].most_common(1)[0][0] for c,(k,p) in T.items() if k=='c' and p in M};fix['得']='ㄉ ㄟ 3' if 'děi' not in M else M['děi'].most_common(1)[0][0]
open(f'{W}lex{n}.txt','w',encoding='utf-8').write(''.join(f'{k} {fix.get(k,v)}\n' for k,v in lex.items()))
def tts(lexicon):
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=K+'model.onnx',voices=K+'voices.bin',tokens=K+'tokens.txt',data_dir=K+'espeak-ng-data',dict_dir=K+'dict',lexicon=K+'lexicon-us-en.txt,'+lexicon),num_threads=1),rule_fsts=','.join(K+x for x in('phone-zh.fst','date-zh.fst','number-zh.fst'))))
many,one=tts(K+'lexicon-zh.txt'),tts(f'{W}lex{n}.txt')
ear=sherpa_onnx.OfflineRecognizer.from_sense_voice(model=A+'model.int8.onnx',tokens=A+'tokens.txt',language='zh',use_itn=False,num_threads=1)
def hear(x,sr):
    z=np.zeros(6000,np.float32);s=ear.create_stream();s.accept_waveform(sr,np.concatenate([z,x,z]));ear.decode_stream(s);return s.result.text
py=lambda s:' '.join(lazy_pinyin(re.sub('[^一-鿿]','',s.replace('1985','一九八五'))))
def trim(x,sr):
    e=np.abs(x);i=np.where(e>.01*max(e.max(),.01))[0];x=x[max(0,i[0]-int(.04*sr)):min(len(x),i[-1]+int(.12*sr))];return np.concatenate([x,np.zeros(int(.08*sr),np.float32)])
bad={}
for x in list(T)[n::N]:
    f=f'{W}{vhash(x)}.wav'
    if os.path.exists(f):continue
    best=None;say=x.strip('“”')
    for sp,tx in ((.85,say),(.8,say+'。'),(.92,say),(.75,say),(1,say+'。')):
        g=(one if T[x][0]=='c' else many).generate(tx,sid=3,speed=sp);s=np.array(g.samples,dtype=np.float32)
        if not len(s):continue
        s=trim(s,g.sample_rate);h=hear(s,g.sample_rate);ok=py(h)==py(x)
        if best is None or ok:best=(s,g.sample_rate,h,ok)
        if ok:break
    s,sr,h,ok=best;sf.write(f,s/max(abs(s).max(),.01)*.89,sr)
    if not ok:bad[x]=h
json.dump(bad,open(f'{W}check{n}.json','w'),ensure_ascii=False,indent=0);print('not heard back the same:',bad)
