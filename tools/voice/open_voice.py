# Polyneco v15: free open-source voice clips for lines that have no Gemini Kore clip yet.
# Runs on GitHub (see .github/workflows/open-voice.yml).
# Kokoro-82M (Apache-2.0) for Japanese, English, Spanish and French; Piper (MIT) for German and Arabic.
# Reads tools/voice/voice_texts.json ({lang: ["key||spoken" or "text"]}), skips lines with a Kore clip in app/audio/<lang>.json,
# writes app/audio/open/<lang>/<hash>.mp3 and the list app/audio/open/<lang>.json. Safe to stop and run again.
import json,os,sys,time,subprocess,unicodedata,wave,io
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
OUT=os.path.join(ROOT,'app','audio','open')
LANGS=(sys.argv[1] if len(sys.argv)>1 else 'ja,en,es,fr,de,ar').split(',')
DEADLINE=time.time()+float(os.environ.get('MINUTES','150'))*60
def vkey(t):
    t=unicodedata.normalize('NFC',str(t)).lower()
    return ''.join(c for c in t if not(c.isspace() or unicodedata.category(c)[0] in 'PS'))
def vhash(t):
    h=0x811c9dc5
    for b in vkey(t).encode('utf-8'):h^=b;h=(h*0x01000193)&0xffffffff
    return '%08x'%h
def mp3(wav_bytes,path):
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','wav','-i','pipe:0','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse','-ac','1','-b:a','48k',path],input=wav_bytes,check=True)
def to_wav(samples,rate):
    import numpy as np
    a=(np.clip(np.asarray(samples,dtype='float32'),-1,1)*32767).astype('<i2')
    b=io.BytesIO();w=wave.open(b,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(a.tobytes());w.close();return b.getvalue()
KOKORO={'ja':('j','jf_alpha'),'en':('a','af_heart'),'es':('e','ef_dora'),'fr':('f','ff_siwis')}
PIPER={'de':'de_DE-thorsten-medium','ar':'ar_JO-kareem-medium'}
def engine(lg):
    if lg in KOKORO:
        from kokoro import KPipeline
        import numpy as np
        code,voice=KOKORO[lg];p=KPipeline(lang_code=code,repo_id='hexgrad/Kokoro-82M')
        def say(t):
            parts=[a for _,_,a in p(t,voice=voice,speed=1.0) if a is not None]
            return to_wav(np.concatenate([np.asarray(x) for x in parts]),24000)
        return say
    from piper import PiperVoice
    from huggingface_hub import hf_hub_download
    name=PIPER[lg];loc,spk,q=name.split('-');lang=loc.split('_')[0]
    base=f'{lang}/{loc}/{spk}/{q}/{name}.onnx'
    m=hf_hub_download('rhasspy/piper-voices',base);hf_hub_download('rhasspy/piper-voices',base+'.json')
    v=PiperVoice.load(m)
    def say(t):
        b=io.BytesIO();w=wave.open(b,'wb');v.synthesize_wav(t,w);w.close();return b.getvalue()
    return say
texts=json.load(open(os.path.join(ROOT,'tools','voice','voice_texts.json'),encoding='utf-8'))
made=0
for lg in LANGS:
    kf=os.path.join(ROOT,'app','audio',lg+'.json')
    kore=set(json.load(open(kf,encoding='utf-8')).keys()) if os.path.exists(kf) else set()
    idxf=os.path.join(OUT,lg+'.json');os.makedirs(os.path.join(OUT,lg),exist_ok=True)
    idx=set(json.load(open(idxf))) if os.path.exists(idxf) else set()
    todo=[]
    for t in texts.get(lg,[]):
        key=t.split('||')[0];spoken=t.split('||')[1] if '||' in t else t
        if vkey(key) in kore or vhash(key) in idx or not vkey(key):continue
        todo.append((key,spoken))
    print(f'{lg}: {len(todo)} to make',flush=True)
    if not todo:continue
    try:say=engine(lg)
    except Exception as e:print(f'{lg}: no engine ({e})',flush=True);continue
    todo=todo[:int(os.environ.get('LIMIT','0')) or None]
    for i,(key,spoken) in enumerate(todo):
        if time.time()>DEADLINE:break
        h=vhash(key)
        try:mp3(say(spoken),os.path.join(OUT,lg,h+'.mp3'));idx.add(h);made+=1
        except Exception as e:print(f'  skipped {spoken!r}: {e}',flush=True)
        if i%50==0:
            json.dump(sorted(idx),open(idxf,'w'));print(f'  {lg} {i+1}/{len(todo)}',flush=True)
    json.dump(sorted(idx),open(idxf,'w'))
    if time.time()>DEADLINE:print('time is up, the next run carries on');break
print(f'Made {made} open-voice clips.')
