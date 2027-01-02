# The Chinese course

Plain text files, one folder. Change the text, run `build.py`, and the course in `alpha/index.html` and the translations in `alpha/tr/` are rebuilt.

- `a1.txt`, `a2.txt`: units. `# n` is the unit, `w` its words, then sentences as `English|中文`. Words are separated by spaces, the gap is in `{ }`, and `*` marks the three grammar examples.
- `grammar.txt`, `titles.txt`, `tr_new.txt`, `names.txt`: grammar notes, unit and card titles and new sentences in the app languages.
- `stories.txt`, `gloss.txt`: the four stories and the extra words you can tap in them.
- `meanings.txt`: word meanings in the app languages that were corrected by hand. `pinyin.txt`: readings that differ from the automatic ones.
- `everyday.txt`: Chinese for the 1,011 everyday words of the big dictionary (`alpha/dict/zh.json`), in the order of `dict/en.json`.
- `build.py`: builds everything. `voice.py`: makes the voice clips. Both say how to run them at the top.

If you change a sentence, make its clip again with `voice.py`. Until then the phone's own Chinese voice reads it.

Stroke order: [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data), from Make Me a Hanzi (Arphic Public License, see `ARPHICPL.TXT`).
Voice: words are recordings from [Audio-CMN](https://github.com/hugolpz/audio-cmn) by Yue Tan, Chen Wang, Nicolas Vion and Hugo Lopez (CC BY-SA 4.0). Sentences are Kokoro 82M v1.1 zh (Apache 2.0).
