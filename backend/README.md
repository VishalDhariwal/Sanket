# SANKET service v2

Replaces the Phase-11 eight-class LightGBM service. That stack scored every detection
into `PERSISTENT_INDUSTRIAL` / `CROP_RESIDUE` / `FOREST` / … from 51 per-pixel features.
The frozen models make no such claim and cannot produce those labels, so the taxonomy is
gone rather than reproduced from something that does not support it. The old code is
parked in `_legacy_phase11/`.

## What it needs

Two bundles, neither committed to the repo:

| bundle | from | contains |
|---|---|---|
| `SANKET_RELEASE_v1` | notebook 26 | frozen models, `contract.json`, `sanket_infer.py` |
| `SANKET_SERVING_PACK_v1` | notebook 27 | scored cells, facility baselines, `manifest.json` |

Unzip both beside this service (or one level up), or point at them with
`SANKET_RELEASE_DIR` / `SANKET_PACK_DIR`. The service starts without them and tells you
what is missing at `/api/v2/health` rather than crashing:

    NO_MODELS → nothing can be scored
    MODELS_ONLY → models loaded, no pack: no facility or cell lookups
    ANOMALY_ONLY → facilities present, cells absent
    FULL → everything

## Run

    pip install -r requirements.txt
    cp .env.example .env && edit FIRMS_MAP_KEY
    uvicorn server:app --reload --port 8000

## The architecture, and why it is shaped this way

A live FIRMS detection carries lat, lon, FRP, brightness, confidence, satellite, time.
That is all it carries. The two models want very different things from it.

### Anomaly detection — genuinely live

A detection within 750 m of a registered facility is assembled with that facility's other
detections **from the same day** into an event, then compared against that facility's
past-only baseline from the pack. Eight derived features, one Isolation Forest, one of
three answers:

    NORMAL · ANOMALOUS · INSUFFICIENT_HISTORY

The assembly step is not cosmetic. The model's inputs (`frp_mean`, `brightness_mean`,
`observation_count`, `night_fraction_event`) describe an *event*. Scoring a raw pixel
would pin `observation_count` to 1 and force `night_fraction_event` to a hard 0 or 1,
distorting two of the eight features. `manifest.json → event_assembly` is the contract;
`scoring.assemble_events` implements it.

**Detection floor.** A 2× step above a facility's own median FRP is *not detectable* —
4.2% caught at a 5% false-positive rate, at or below chance. Useful detection begins near
3×, near-certain at 5×. Every alert carries `frp_vs_baseline` and
`exceeds_detection_floor` so the UI can be honest about which side of that line it sits on.

### Classification — a reference lookup, not live inference

The classifier's 36 inputs summarise a cell's multi-year history: `months_active`,
`years_active`, `events_total`, `gap_days_mean`, land-cover fractions, climate normals.
None of that can be computed from a detection four minutes old. So a detection is snapped
to its H3 cell (BallTree, ≤ 1 km) and that cell's **precomputed** score is read.

A detection that snaps to no cell returns `NEW_LOCATION` and **no score**. That is the
correct answer, not a gap: we have never observed that place before, and the model card
says outright *do not score a single detection with this model*.

#### The scope rule — read this before trusting any cell score

The pack ships every recurring cell in India (17,447). The classifier is **not entitled to
score most of them**. It was trained to separate factory from town among *built-up* cells,
and handing it farmland or forest is out of domain. Measured on the real pack:

| population | AUC vs "within 500 m of named heavy industry" |
|---|---|
| all 17,447 recurring cells | **0.3306** — worse than chance, inverted |
| built-up only (`frac_built >= 0.10`), 1,674 cells | **0.6685** — in line with the validated 0.7384 |

Over the full population the ranking *inverts*: cells beside real heavy industry score
lowest (median 0.727) and remote rural cells highest (0.880). Restricted to built-up cells
the top of the queue becomes Visakhapatnam Steel Plant, JSW Ispat, Vadinar Refinery, RCF,
NMDC Nagarnar, Reliance Refinery — 20 of the top 25 within 2.5 km of named heavy industry.

`pack._apply_scope` enforces this at load: out-of-scope cells keep their history (event
counts, years active) and are marked `OUT_OF_SCOPE` with no score. Ranks are recomputed
*inside* the scope, because the pack's own rank spans the whole meaningless population.
Tune with `SANKET_CELL_SCOPE_MIN_BUILT`; 0.10 is the sweep peak.

`industrial_score` is a **ranking**, not a calibrated probability — the model was trained
on a matched set whose prevalence is far above the field's. Sort and take the top K; quote
lift over base rate, never raw precision.

## Endpoints

| endpoint | purpose |
|---|---|
| `GET /api/v2/health` | bundle + feed state, and every problem found at load |
| `GET /api/v2/model` | measured envelope, thresholds, detection floor, hard limits |
| `GET /api/v2/facilities` | registry; `servable` marks those with enough history to judge |
| `GET /api/v2/facilities/{id}` | one facility: baseline, today's events, verdict, why |
| `GET /api/v2/alerts` | facility-days above their own normal, ranked |
| `GET /api/v2/live` | live detections as GeoJSON, with cell context and facility verdict |
| `GET /api/v2/cells/{cell}` | cell dossier: score, rank, all 36 features by group |
| `POST /api/v2/refresh` | bypass the poll TTL; `?reload_bundles=true` re-reads from disk |

## Things that will bite you

- **The pack goes stale.** Cell features are a snapshot of one split; facility baselines
  run to a fixed cutoff in `manifest.json`. Re-run notebook 27 to refresh. Nothing warns
  you automatically.
- **The anomaly model is a pickle**, tied to the scikit-learn version that wrote it —
  hence the `==` pin in `requirements.txt`. If it fails to load, `/api/v2/health` says so.
- **FIRMS NRT updates roughly every 3 hours.** `SANKET_POLL_TTL_S` defaults to 1800 s;
  polling harder buys nothing.
- **Partial FIRMS failure is normal.** One source timing out does not fail the request;
  `health.feed.sources_failed` lists what broke.
- **`servable=false` is not an error.** Most registered facilities do not have 50+
  detections over 6+ months. They are shown on the map and never given a verdict.
