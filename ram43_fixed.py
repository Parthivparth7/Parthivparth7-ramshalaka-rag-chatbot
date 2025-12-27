# ram43_fixed.py
# ======================================
# RAMSHALAKA RAG ENGINE (LOCKED)
# ======================================

import pandas as pd
import numpy as np
import pickle
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

BASE = "C:/Users/pc/Desktop/project-20251223T060559Z-3-001/project"

# ---------------- LOAD DATA ----------------
ramshalaka_df = pd.read_csv(f"{BASE}/ramshalaka.txt")

chaupai_embeddings = np.load(f"{BASE}/chaupai_embeddings.npy")

with open(f"{BASE}/chaupai_meta.pkl", "rb") as f:
    chaupai_meta = pickle.load(f)

embed_model = SentenceTransformer(
    "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
)

# ---------------- CORE LOGIC ----------------
def get_ramshalaka_phrase_from_index(start_index, step=9, n_words=24):
    words, i = [], 0
    while len(words) < n_words:
        flat = (start_index + i * step) % 225
        r, c = divmod(flat, 15)
        val = str(ramshalaka_df.iloc[r, c + 1]).strip()
        if val not in ("0", "", "nan", "NaN"):
            words.append(val)
        i += 1
    return " ".join(words)

def semantic_search_on_chaupai_wordwise(ram_emb):
    best, best_score = None, -1
    for i, ch_emb in enumerate(chaupai_embeddings):
        sim = cosine_similarity(ram_emb[:24], ch_emb[:24])
        score = float(sim.max(axis=1).mean())
        if score > best_score:
            meta = chaupai_meta[i]
            best_score = score
            best = {
                "चौपाई": meta["चौपाई"],
                "स्थान": meta["स्थान"],
                "फल": meta["फल"],
            }
    return best

# ---------------- PUBLIC API ----------------
def run_rag(thread_id: str, ramshalaka_index: int):
    phrase = get_ramshalaka_phrase_from_index(ramshalaka_index)
    emb = embed_model.encode(phrase.split(), normalize_embeddings=True)
    result = semantic_search_on_chaupai_wordwise(emb)

    return {
        "thread_id": thread_id,
        "ramshalaka_index": ramshalaka_index,
        "ramshalaka_phrase": phrase,
        "chaupai_result": result
    }
