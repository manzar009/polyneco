# Dictionary build

core/*.tsv: everyday words checked by hand (en, pos, ja, kana, es, fr, de, ar, ar transliteration).
build.py merges them with the open Japanese course word lists and fills other languages from Open Multilingual Wordnet 1.4 and OdeNet (CC BY / CC BY-SA), then writes dict/*.json.
core.js, app.js and site.js are the dictionary code pasted into app/index.html and index.html.
