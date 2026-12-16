# learner romaji for a Japanese sentence: split the hand-written kana at word/particle boundaries found by janome
# on the kanji line ("あめが ふると" -> "ame ga furu to"). Falls back to the plain kana when the readings disagree.
import re
from janome.tokenizer import Tokenizer
from romaji import romaji
TK=Tokenizer()
PUN=set(' 　、。，．！？!?「」『』（）()・…〜～ー,.')
k2h=lambda s:''.join(chr(ord(c)-96) if 'ァ'<=c<='ヶ' else c for c in s)
SEP_AUX={'です','だ'}
iskana=lambda s:all(('ぁ'<=c<='ゖ') or ('ァ'<=c<='ヺ') or c=='ー' for c in s)
def toks(kanji):
    o=[]
    for t in TK.tokenize(kanji.replace(' ','')):
        s=t.surface
        if all(c in PUN and c!='ー' for c in s):continue
        p=t.part_of_speech.split(',')
        join=bool(o) and ((p[0]=='助動詞' and t.base_form not in SEP_AUX) or
            (p[0]=='助詞' and p[1]=='接続助詞' and s in ('て','で','ば')) or p[1]=='接尾')
        r=k2h(s) if iskana(s) else k2h(t.reading if t.reading!='*' else s)
        o.append((s,r,join))
    return o
def segs(kanji,norm):
    T=toks(kanji);pos=0;out=[];i=0
    while i<len(T):
        s,r,join=T[i]
        if norm.startswith(r,pos):out.append((len(r),join));pos+=len(r);i+=1;continue
        if iskana(s):return None
        j=i+1
        while j<len(T) and not iskana(T[j][0]):j+=1
        if j==len(T):q=len(norm)
        else:
            q=norm.find(T[j][1],pos+1)
            if q<0:return None
        out.append((q-pos,join));pos=q;i=j
    return out if pos==len(norm) else None
def jroma(kana,kanji):
    try:
        norm=k2h(''.join(c for c in kana if not(c in PUN and c!='ー')))
        sg=segs(kanji,norm)
        if not sg:return romaji(kana)
        bounds=set();acc=0
        for k,(n,join) in enumerate(sg):
            if k and not join:bounds.add(acc)
            acc+=n
        out='';n=0
        for c in kana:
            if c==' ':continue
            if c in PUN and c!='ー':out+=c;continue
            if n in bounds and out and out[-1] not in ' ':out+=' '
            out+=c;n+=1
        return romaji(re.sub(r'([、，,]) *',r'\1 ',out).strip())
    except Exception:
        return romaji(kana)
if __name__=='__main__':
    for k,j in [('あしたは あめが ふると おもいます。','明日は 雨が 降ると 思います。'),('らいねんから ひとりで くらすことに した。','来年から 一人で 暮らすことに した。'),('これは わたしの かぞくです。','これは わたしの 家族です。'),('こどもにとって、こうえんは たいせつな あそびばです。','子供にとって、公園は 大切な 遊び場です。'),('ケンさんは もう かえったと おもいます。','ケンさんは もう 帰ったと 思います。'),('しごとを とちゅうで やめないで ください。','仕事を 途中で やめないで ください。')]:print(jroma(k,j))
