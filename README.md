# Trader Math Options Lab

Private options and probability trainer (Turkish and English) for Eray. Not for distribution. Separate from Trader Math Games: own name, icon, data folder and Android id (`com.eray.optionslab`).

- `src/` app code, `src/lab/` topics, engine and tools; `node build.mjs` bundles everything into `dist/index.html` (works offline).
- `desktop/` Windows shell (Electron). `android/` Capacitor project; `.github/workflows/android.yml` builds an APK once the project is in a repository.
- Network addresses: `https://api.anthropic.com`, used only when the AI coach is on, and `https://api.frankfurter.dev`, used only when you press "Fetch the current rate" on the USDTRY forward desk. The key is stored encrypted on the device and never enters a backup.
- Tests: `lab_math.mjs`, `lab_table.mjs`, `lab_merge.mjs`, `lab_dump.mjs` + `lab_oracle.py` (independent recomputation), `lab_greeks.mjs` (Greeks by repricing, formats), `lab_sim.mjs` (simulated learners), `lab_path.mjs` (learning path), `lab_ui.py`, `lab_new.py` , `lab_flow.py`, `lab_coach.py` (interactive coach against a scripted model) and `lab_chat.py` (chat features, close buttons), `lab_float.py` (floating window, area selection), `lab_iv.py` (scored interview, offer of help, formulas) (browser).
