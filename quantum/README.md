# Quantum from Zero

Quantum mechanics from the first symbol, for Eray. Android id `com.eray.quantumfromzero`.

- `base/` the app 1.0.0 without its lessons, `src/` what later versions add, `data/` lessons, quiz options, symbol drawings.
- `python3 tools/fix1.py && python3 tools/pics.py && python3 tools/build.py` writes the app to `out/app` (`www/` is the page, the rest is the Windows shell).
- `android/build.sh 1.1.0 10100 out.apk` builds the signed APK (needs QZ_KEYSTORE and QZ_PASS; the key is never in git).
- Release: put the signed APK on the branch `apk`, push `quantum/`; `.github/workflows/quantum.yml` tests it on an emulated phone and publishes the release `quantum`.
- `test/t*.py` browser tests, `test/android.sh` phone test.
