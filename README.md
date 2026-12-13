<img src="assets/icon.svg" width="64" height="64" alt="">

# Plain Data

A small, working dataset-checkup MVP: upload a CSV, see what's wrong with
it, prepare a clean copy, and compare simple baseline models — all in the
browser. No account, no uploads to a server; the file never leaves the page.

## What it does

1. **Upload** — drag and drop a CSV onto the upload panel, or drag one of
   the six bundled library dataset cards straight onto the upload box
   (clicking a card loads it too). The white-wine sample is the UCI Wine
   Quality dataset (4,898 rows × 12 cols, target `quality`). The source
   file has 937 duplicate rows and no missing cells; 600 cells were
   blanked in a few numeric columns for the demo, leaving 741 duplicate
   rows and 600 missing cells to clean. A "System design" page in the app
   explains the architecture.
2. **Inspect** — real profile of the file: row/column counts, per-column
   type, missing cells, duplicate rows and distinct values. Pick the
   outcome (target) column to predict.
3. **Prepare** — works on a copy: exact duplicate rows are dropped, missing
   values are filled with the column median (numeric) or most common value
   (category). The original file is never overwritten.
4. **Benchmark** — ten baselines (majority, nearest centroid, Gaussian
   Naive Bayes, kNN k=3/k=5, logistic regression, linear SVM, decision
   tree, random forest, AdaBoost) scored with stratified 5-fold
   cross-validation (accuracy + compute time). Step 4 also recommends a
   model order by matching your dataset fingerprint against the bundled
   library (`scripts/build-library.mjs` → `public/datasets/index.json`);
   the cross-validation winner still makes the final pick. Distance and
   linear models use features standardised inside each training fold.
   Export the scores when done.

## Limits (by design, for this MVP)

- CSV only, up to 15 MB, at least 12 rows; each target class needs at least
  2 rows. Categories are encoded as indices (trees therefore treat them
  as ordered), and imputation is fitted on the full dataset before
  cross-validation, so treat tiny score gaps as noise.
- No outlier/leakage detection and no hyperparameter tuning. Treat
  scores as an early signal, not a verdict.
- Everything runs locally in the browser (parsing via PapaParse). Large
  files will take longer in the cleaning/benchmark steps.

## Run it

```bash
npm install
npm run dev     # local dev server
npm run build   # production build (served from /major-project/ on GitHub Pages)
npm run lint    # oxlint
```

UI components come from Stepwise UI (`components/stepwise/`), with Tailwind
v4 for styling.

## Stack

- React + Vite
- Stepwise UI (button, file uploader, chip, progress, select)
- PapaParse for CSV · lucide-react icons · motion/lisse for the Stepwise
  button internals
