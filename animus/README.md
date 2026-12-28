# Animus

Private trainer for body language, reading people and conversation, in Turkish and English. Same look and navigation as Trader Math Options Lab, but a separate app: own package id (`com.eray.animus`), own data, own backup.

- `src/an/body1.js`, `body2.js`: 17 body regions with 98 signals · `lessons.js`: 25 lessons · `scenes.js`: 24 scenes · `tricks.js`: 92 tricks · `lib.js`: Turkish study notes
- `src/an/q.js`: question engine and spaced repetition · `fig.js`: the drawn person of the lessons · `man.js`: the detailed, moving person of the observation room · `crowd.js`: several people with one clock · `room.js`: the places behind them · `obs.js`: observation room (eight exercises) · `group.js`: watch the group · `flirt.js`: is she interested? · `ui.js`: pages · `coach.js`: AI coach
- Build: `npm ci` in the folder above, then `npm run build` here. Tests: `sh test/run_engine.sh`, `python3 test/ui.py`, `test/man.py`, `test/scenes.py`, `test/notes.py`, `test/coach.py`, `test/backup.py`

Network: only `api.anthropic.com`, and only when the coach is switched on with an own key.
