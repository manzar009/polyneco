"""Puts the profile system into the app and Alpha: python3 tools/profiles/build.py (from the repository root).
The first run also changes the code around it. Later runs only refresh the marked blocks from store.js, ui.js and strings.txt."""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
read = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read().strip('\n')

def rep(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:90])
    return s.replace(old, new)

def cut(s, a, b, new):
    assert s.count(a) == 1 and s.count(b) == 1, (a, s.count(a), b, s.count(b))
    i, j = s.index(a), s.index(b); assert i < j, a
    return s[:i] + new + s[j:]

def mark(name): return f'/*pf:{name}*/', f'/*pf:{name}:end*/'

def edits(s, app):
    o, c = mark('store')
    i = s.index('let S;\ntry{S=Object.assign(DEFAULT(),JSON.parse(localStorage.getItem(KEY)'); j = s.index('\n', i + 8)
    s = s[:i] + f'{o}{c}\nlet S;\ntry{{S=Object.assign(DEFAULT(),PF.load())}}catch(e){{S=DEFAULT()}}' + s[j:]
    s = rep(s, "const KEY='polyneco-v12';\n", '')
    s = rep(s, 'const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};', 'const save=()=>PF.save();')
    # a course update used to delete progress; saves that know their unit names are matched by name instead
    s = rep(s, "ol.includes(l)).forEach(l=>{if(S.prog&&S.prog[l])", "ol.includes(l)).forEach(l=>{if(!S.pn&&S.prog&&S.prog[l])")
    s = rep(s, "if(nw.length){if(S.prog&&S.prog.ja)", "if(nw.length){if(!S.pn&&S.prog&&S.prog.ja)")
    if app == 'alpha':
        s = rep(s, "if(!S.kanaV1){S.kanaV1=1;", "if(!S.kanaV1&&S.pn)S.kanaV1=1;if(!S.kanaV1){S.kanaV1=1;")
    # the simulated sign-in is replaced by the profile pop-up
    s = cut(s, "const SOC={\n", "function splash(){", '')
    s = cut(s, "function signupSheet(mode='signup'){", "const isGuest=()=>", '')
    s = rep(s, """<button class="btn ghost block" id="ph">${ic('phone')} Continue with phone</button>""", '')
    s = rep(s, " $('#ph',d).onclick=()=>phoneFlow('signup');\n", '')
    s = rep(s, "isGuest()?['lang','purpose','level','time']", "isGuest()||S.named?['lang','purpose','level','time']")
    s = rep(s, "if(isGuest()&&!S.askedSave){S.askedSave=true;", "if(isGuest()&&S.askedSave!==today()){S.askedSave=today();")
    s = rep(s, "<b>Save your progress</b><div class=\"small muted b\">Keep your fish, streak and stamps on any phone.</div>", "<b>Save your progress</b><div class=\"small muted b\">Make a profile to keep your fish, streak and stamps.</div>")
    s = rep(s, "Sign up to save your progress and name.</div>", "Make a profile to save your progress and name.</div>")
    i = s.index("    :`<div class=\"card\"><div class=\"setrow static\">${S.account"); j = s.index('\n', i)
    s = s[:i] + "    :`<div class=\"card\"><div class=\"setrow static\">${meav(32)}<span class=\"grow\"><span class=\"noi18n\">${esc(myName())}</span><div class=\"tiny muted b\">Your progress is saved in this profile</div></span></div></div>`}" + s[j:]
    s = rep(s, '   <div class="card mt16"><button class="setrow" id="tr">', """   <div class="card mt16"><button class="setrow" id="pfsw">${ic('paw')}<span class="grow">Switch profile</span><span class="chev">${IC.chev()}</span></button>
    <button class="setrow" id="pfbk">${ic('shield')}<span class="grow">Back up my progress<div class="tiny muted b">Save a file to move to another phone</div></span><span class="chev">${IC.chev()}</span></button></div>
   <div class="card mt16"><button class="setrow" id="tr">""")
    s = rep(s, " $('#gl',d).onclick=goalSheet;\n", " $('#gl',d).onclick=goalSheet;\n $('#pfsw',d).onclick=()=>{Sound.tap();profilesScreen()};$('#pfbk',d).onclick=pfBackup;\n")
    s = rep(s, 'Your progress on this phone will be erased.</p></div>', 'The progress in this profile will be erased.</p></div>')
    s = rep(s, "$('#yes',v).onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}S=DEFAULT();save();splash()}};", "$('#yes',v).onclick=pfReset};")
    s = rep(s, "$('#lo',d).onclick=()=>{S.onboarded=false;S.account=null;S.guest=false;save();splash()};", "$('#lo',d).onclick=pfLogout;")
    o, c = mark('ui')
    s = rep(s, "\nif(!S.onboarded)splash();", f"\n{o}{c}\npfCourses();if(S.onboarded)pfKeep();\nif(PF.idx.out)profilesScreen();else if(!S.onboarded&&S.named)setupFresh();else if(!S.onboarded)splash();")
    return s

STR = set(l.split('|')[0] for l in read('strings.txt').split('\n'))
for app in ('app', 'alpha'):
    f = os.path.join(app, 'index.html'); s = open(f, encoding='utf-8', newline='').read()
    if '/*pf:store*/' not in s: s = edits(s, app)
    for n, body in (('store', read('store.js')), ('ui', read('ui.js').replace('@@APP@@', app))):
        o, c = mark(n); i, j = s.index(o) + len(o), s.index(c); s = s[:i] + '\n' + body + '\n' + s[j:]
    # translations sit after the "Log out" line; drop ours first so a rebuild does not repeat them
    k = re.search(r'^Log out\|.*\n', s, re.M); head, tail = s[:k.end()], s[k.end():]
    while tail.split('|', 1)[0] in STR: tail = tail.split('\n', 1)[1]
    s = head + read('strings.txt') + '\n' + tail
    open(f, 'w', encoding='utf-8', newline='').write(s); print(f, len(s))
