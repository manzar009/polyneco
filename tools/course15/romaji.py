# kana → Hepburn romaji (good enough for learner hints)
H={'あ':'a','い':'i','う':'u','え':'e','お':'o','か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko','さ':'sa','し':'shi','す':'su','せ':'se','そ':'so',
'た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to','な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no','は':'ha','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho',
'ま':'ma','み':'mi','む':'mu','め':'me','も':'mo','や':'ya','ゆ':'yu','よ':'yo','ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro','わ':'wa','を':'o','ん':'n',
'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go','ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo','だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do',
'ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo','ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po','ゔ':'vu',
'ぁ':'a','ぃ':'i','ぅ':'u','ぇ':'e','ぉ':'o'}
Y={'ゃ':'ya','ゅ':'yu','ょ':'yo'}
def kata2hira(s):return ''.join(chr(ord(c)-0x60) if 'ァ'<=c<='ヶ' else c for c in s)
def romaji(s,particles=True,keepou=False):
    s=kata2hira(s);out=[];i=0
    words=s.split(' ')
    res=[]
    for w in words:
        out='';i=0
        while i<len(w):
            c=w[i];n=w[i+1] if i+1<len(w) else ''
            if c=='っ':
                nx=romaji(w[i+1:i+2],False) if i+1<len(w) else ''
                out+=('t' if nx.startswith('ch') else nx[:1]) if nx and nx[0].isalpha() else ''
                i+=1;continue
            if c=='ー':
                out+=out[-1:] if out else '';i+=1;continue
            if n in Y and c in H:
                b=H[c]
                if b in('shi','chi','ji'):out+=b[:-1]+Y[n][1:]
                else:out+=b[:-1]+Y[n]
                i+=2;continue
            if c=='ん' and n and H.get(n,'x')[0] in 'aiueoy':out+="n'";i+=1;continue
            out+=H.get(c,c);i+=1
        tail=''
        if particles and len(w)>1 and w[-1] in 'はへ' and w not in('こんにちは','こんばんは'):
            out=romaji(w[:-1],False);tail=' wa' if w[-1]=='は' else ' e'
        elif particles and w in('は','へ'):out={'は':'wa','へ':'e'}[w]
        import re as _r
        if not keepou:out=out.replace('ou','ō')
        out=out.replace('uu','ū').replace('oo','ō')
        res.append(out+tail)
    return ' '.join(res).replace('。','.').replace('、',',').replace('？','?').replace('！','!')
if __name__=='__main__':
    for t in ['わたしは ゆきです。','ちょっと まって ください。','がっこうへ いきます。','きって','しゃしん','こーひー','てんいん','きゅうにゅう']:print(t,romaji(t))
