# Quickstart. Runnable from anywhere: python examples/quickstart.py
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)          # so `import sanket_infer` works from any cwd

import pandas as pd
from sanket_infer import Sanket

s = Sanket(ROOT)
print(s)

cells = pd.read_parquet(os.path.join(HERE, 'example_cells.parquet'))
out = s.score_cells(cells)
print(out[['industrial_score', 'industrial_rank', 'industrial_flag']].head(10))

# Take the ranked top slice, not the raw probability:
top = out.sort_values('industrial_rank').head(25)
print('cases in top 25:', len(top))
