# SANKET_RELEASE_v1

Frozen 20260911_044341. Two models, one import.

## Install

    pip install xgboost scikit-learn pandas pyarrow

Built with xgboost 3.4.1, scikit-learn 1.6.1, python 3.13.15. The classifier is portable JSON. **The anomaly model is a pickle**,
so it is tied to that scikit-learn version — if yours differs and it fails to load, install the
pinned version or re-fit from notebook 21.

## Use

    from sanket_infer import Sanket
    s = Sanket('/path/to/SANKET_RELEASE_v1')

    out = s.score_cells(cells_df)                      # industrial_score, rank, flag
    out = s.score_facility_events(events_df, derive=True)   # anomaly_score, status

`cells_df` needs the columns listed in `contract.json -> classifier.features`. (36 of them.)
`events_df` with `derive=True` needs raw event fields plus past-only facility baselines — see
`contract.json -> anomaly.derivation_sql` for the exact query, or pass the eight derived
features directly with `derive=False`.

Run `python examples/quickstart.py` from this folder to see it work on 200 real rows.

## What the numbers mean

- Classifier, validation (matched 1:3): ROC 0.7384, 95% CI [0.7004, 0.7822]
- Classifier, held-out test (matched 1:3): ROC 0.7891, 95% CI [0.7468, 0.83]
- Anomaly detector: detection floor ~3x. A 2x step is NOT detectable.

**Rank, do not threshold.** The classifier was trained on a matched set with far higher
prevalence than the field, so its probabilities are inflated. Sort by `industrial_rank` and
review the top K. Quote lift over base rate, never raw precision.

## Hard limits

- Do not score a single satellite detection with the classifier. It scores recurring cells.
- Do not read the classifier's output as a calibrated probability. Rank, then take the top K.
- Do not claim the anomaly detector catches small excursions. Its floor is about 3x.
- Labels behind the classifier are SILVER tier (rule-derived from OSM proximity).

Full measured envelope and caveats: `MODEL_CARD.md`.
