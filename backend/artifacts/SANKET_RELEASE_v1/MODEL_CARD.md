# SANKET model card

Frozen 20260911_042614 by `F01_20260911_042614_freeze`. Performance measured by `E01_20260911_032512_envelope` (notebook 23).
All numbers below are read from that run's saved report. None are retyped or recomputed here.

Two models are frozen. They answer different questions and must not be substituted for each other.

---

## Model 1 — per-facility anomaly detector (Isolation Forest)

- Run `M01_20260910_190103_iforest` · `09_MODELS/isolation_forest/M01_20260910_190103_iforest/model.pkl`
- 8 features · decision threshold 0.70 (calibrated 70% threshold)
- Scope: 190 named heavy-industry facilities with >= 50 prior detections
  over >= 6 months; 107,851 events.
- Question it answers: *is this facility burning unusually, relative to its own history?*
- Label-free. It does not know what industry is; it knows what this facility normally does.
  Because it needs no labels, it does not depend on the contested industrial-vs-not claim below.

### Measured envelope

- Transfers to unseen facilities: anomaly rate 0.0509 (seen) vs 0.0351 (unseen), gap 0.0158, with near-identical median scores.
- Sensitivity by synthetic FRP injection at a fixed 5% false-positive rate:

  | step size | detected |
  |---|---|
  | 1.5x facility median FRP | 2.8% |
  | 2.0x facility median FRP | 4.2% |
  | 3.0x facility median FRP | 40.1% |
  | 5.0x facility median FRP | 99.9% |
  | 10.0x facility median FRP | 100.0% |
  | 20.0x facility median FRP | 100.0% |

- **Operating floor: a 2x step is invisible.** 4.2% detected against a 5% false-positive rate is
  at or below chance. Useful detection begins near 3x and is near-certain at 5x. State this
  whenever the detector is described — it catches step changes, not small excursions.

---

## Model 2 — industrial-vs-non-industrial classifier (XGBoost)

- Run `I02_20260910_190424_production` · `09_MODELS/xgboost/I02_20260910_190424_production/model.json` (and `.ubj`)
- 36 features
- **Artefact was repaired on 20260911_042614**: the file named `model.json` had been written in
  UBJSON because an atomic `.tmp` suffix defeated XGBoost's format dispatch. It is now
  genuine JSON, verified to reload and reproduce identical predictions.
- Scope: recurring thermal cells only, matched on land cover, whole geographic blocks held out.
  It separates *factory from town*, not fire from non-fire. It scores cells, never single detections.

### Measured envelope

Matched design 1:3, caliper 0.25, 632 training rows (273 cases), worst land-cover |std diff| 0.07.

| feature set | ROC-AUC | 95% CI | clears chance |
|---|---|---|---|
| everything | 0.7384 | [0.7004, 0.7822] | yes |
| behaviour (incl weather) | 0.6597 | [0.6178, 0.7008] | yes |
| landcover | 0.6376 | [0.5929, 0.6795] | yes |
| thermal+persistence | 0.5802 | [0.5393, 0.6233] | yes |
| thermal+persistence (selected) | 0.5700 | [0.5270, 0.6151] | yes |

### The honest reading

With land cover matched and whole regions held out, thermal behaviour on its own — FRP,
brightness, recurrence, night fraction, no weather, no land cover — clears chance:
**ROC 0.5802, 95% CI [0.5393, 0.6233]**.

That is the project's claim, and it is a small effect. Land cover alone scores higher
(0.6376), and the full model higher still (0.7384).
The defensible sentence is:

> Fire behaviour alone separates industrial from non-industrial recurring thermal
> locations above chance (ROC 0.5802, lower bound 0.5393) in regions the
> model never trained on, with land cover matched between cases and controls. The effect
> is modest; land cover and weather each carry more of the full model's performance.

Do not shorten this to "our model detects industrial fires from their thermal signature".
The measured contribution of thermal behaviour does not support that phrasing.

### Two caveats that change how the numbers should be quoted

**1. Match ratio inflates the headline.** Loosening the match from 1:3 to 1:8 raised
land-cover-only ROC by +0.0357 and `everything` by +0.0406.
Those deltas are nearly equal, so essentially the entire apparent gain at 1:8 is residual
land-cover confounding leaking back in, not a real improvement. **Quote the 1:3 numbers.**
The 1:8 figures in `10_EVALUATION` are a sensitivity check, not a result.

**2. The matching is marginal, not joint.** Every land-cover variable is balanced one at a time
(worst |std diff| 0.07, best single-feature AUC 0.5179 —
essentially chance). Yet a tree model given all 12
land-cover variables together still reaches 0.6376. Matching removed each
variable's marginal association; it did not remove their joint structure. So "land cover matched
away" is an overstatement — the correct phrase is "land cover matched marginally".

### Known limits — read before deploying

- Small matched sample (273 cases). Quote intervals, never point estimates.
- Weather features are largely climate, and climate is geography. A model leaning on them can
  transfer across held-out blocks without having learned anything about fire.
- The test split has never been read. Every number here is train/validation.
- Labels are SILVER tier (rule-derived, OSM proximity). The 300-row GOLD worklist is unverified.
- Do NOT score a single detection with this model. It scores recurring cells.

### Operating point

- Threshold 0.5: precision 0.633, recall 0.645, lift 1.51x.

| queue depth | precision@K | lift | cases caught |
|---|---|---|---|
| top 10 | 1.0 | 2.39x | 10 (4%) |
| top 25 | 1.0 | 2.39x | 25 (9%) |
| top 50 | 0.92 | 2.2x | 46 (17%) |
| top 100 | 0.84 | 2.01x | 84 (31%) |
| top 200 | 0.705 | 1.68x | 141 (52%) |

Precision here is conditional on the matched design's prevalence (0.4187), which is an artefact of 1:3 matching and far above any real
base rate. **In deployment, quote lift, not precision** — precision will fall as the base
rate falls, lift will not.

---

## Provenance

| notebook | contribution |
|---|---|
| 18 | negative redesign — controls became built-up cells without heavy industry |
| 19 | matched comparison at 1:3, worst \|std diff\| 0.07 |
| 21 | isolation forest — facility holdout and injection sensitivity |
| 22 | feature-group attribution at 1:8 |
| 23 | both ratios under one protocol; confounding check; operating points |
| 24 | artefact repair and freeze (this record) |

---

## TEST SPLIT RESULT — measured once, 20260911_043355

Frozen artefact `I02_20260910_190424_production` scored on the held-out test split. No
retraining, no tuning, threshold fixed from validation. This supersedes the line elsewhere
in this card saying the test split has never been read.

- **Matched test (1:3, caliper 0.25): ROC 0.7891, 95% CI [0.7468, 0.83]** (203 cases, worst |std diff| 0.28)
- Full test population: ROC 0.836, 95% CI [0.808, 0.8642], PR-AUC 0.7185 at prevalence 0.2547
- At threshold 0.5: precision 0.5522, recall 0.6852, lift 2.17x

Brier score 0.15155. The model was trained on a matched set
with far higher prevalence than the field, so its probabilities are inflated —
**use the ranking, not the raw probability.**

The test split is now spent. Any further evaluation against it is validation, not test.
