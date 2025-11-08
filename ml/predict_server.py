from fastapi import FastAPI
app = FastAPI()

# lightweight in-memory sample suggestions for demo
SAMPLE = [
  {"label":"Diabetes mellitus (E10-E14)","code":"E10-E14"},
  {"label":"Type 1 diabetes (E10)","code":"E10"},
  {"label":"Type 2 diabetes (E11)","code":"E11"},
  {"label":"Hypertensive heart disease (I11)","code":"I11"}
]

@app.get('/predict')
def predict(q: str = ''):
  qlow = q.lower()
  res = [s for s in SAMPLE if qlow in s['label'].lower() or qlow in (s['code'] or '').lower()]
  return {"suggestions": res[:10]}
