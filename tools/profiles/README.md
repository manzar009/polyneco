# Profiles and saved progress

Every learner has a profile with their own save in the browser's storage on their device. There is no server.

- `store.js`: where saves live, loading, the damaged-save fallback. `ui.js`: pop-up, profile list, backup, course matching. `strings.txt`: translations (en, ja, zh, es, fr, de, ar).
- After a change, run `python3 tools/profiles/build.py` from the repository root. It updates `app/index.html` and `alpha/index.html`.

To keep everyone's progress when you ship a new version:

- Keep the storage names `polyneco-profiles` and `polyneco-save-<id>`, and keep the app at the same web address.
- Units can be added, moved or removed freely: progress is matched by level and unit name. If you rename a unit, its progress is kept in `S.kept` but no longer shown, so move the old name to the new one in `pfCourses`.
- Give new fields a default in `DEFAULT()`.
