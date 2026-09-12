# Quickstart - runnable from anywhere: python examples/quickstart.py
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)

import pandas as pd
from sanket_firetype import FireType

ft = FireType(ROOT)
print('classes:', ft.c['classes'])
print(ft.cells.fire_type.value_counts())

# live detections -> a class and the tier that produced it
det = pd.DataFrame({'latitude': [22.34, 30.9], 'longitude': [69.85, 75.8],
                    'acq_date': ['2026-11-05', '2026-11-05'], 'daynight': ['N', 'D']})
print(ft.classify_live(det)[['latitude','longitude','fire_type','tier','snap_m']])
