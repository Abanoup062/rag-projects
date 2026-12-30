# Cloudflare RAG Projects

Two retrieval-augmented assistants that run entirely on Cloudflare's edge: Workers for compute, Workers AI for embeddings, Vectorize for vector search, and a domain dataset behind every answer. Both are Arabic-first, built for real users in Egypt, and shipped as single-module Workers with no npm dependencies and no build step.

| Project | Domain | Live |
| --- | --- | --- |
| `boq-rag` | Bill-of-quantities and cost assistant for construction projects | https://boq-rag.emadabanoup0.workers.dev |
| `el-fara3na-rag` | Unit catalogue and pricing assistant for a real-estate developer | https://el-fara3na-rag.emadabanoup0.workers.dev |

Both Workers answer questions in Egyptian Arabic. Every number they return is computed from the dataset that ships with the code, so figures are reproducible rather than generated.

## Repository layout

```
boq-rag/
  worker.js                  # the deployed Worker module (index + retrieval + answer engine + UI)
  cloudflare-settings.json   # Worker configuration as deployed (bindings, compatibility date)
el-fara3na-rag/
  index.js                   # the deployed Worker module (catalog + engine + page + main)
  cloudflare-settings.json   # Worker configuration as deployed (bindings, compatibility date)
```

---

## 1. boq-rag — bill of quantities assistant

**Live:** https://boq-rag.emadabanoup0.workers.dev

A question-answering layer over a construction bill of quantities (BOQ). The dataset is structured as project → floor → item: concrete grades, rebar, brickwork, cement, water, finishes, each with quantities, unit rates and cost. A user asks in plain Egyptian Arabic ("الدور التالت فيه كام خرسانة؟", "المشروع كله بيتكلف كام؟") and gets the quantity or cost for exactly the scope they asked about, plus the source items it was computed from.

### How it works

- **Single-module Worker.** One file, no dependencies, no bundler, no npm install. Deploying is uploading `worker.js`; the `AI` binding is the only infrastructure it needs.
- **Embedded vector index.** The 93 BOQ chunks are embedded with `@cf/baai/bge-m3` (1024 dimensions) ahead of time and shipped inside the Worker bundle as a base64-packed, scale-quantized array (`globalThis.__INDEX__`). The Worker decodes it at cold start and scores queries with cosine similarity in-process.
- **Retrieval without a network hop.** At request time the Worker embeds the question with `@cf/baai/bge-m3` and runs the similarity search in memory, so source attribution costs one Workers AI call and no external vector service. `/health` reports the index size, dimension and embedding model so the deployed index is verifiable.
- **Deterministic answer engine.** A normalizer and parser resolve the question into structured intent: which project, which floor, which item kinds, and whether the user wants a quantity or a cost. The answer builder then computes the figures from the parsed BOQ, with unit conversions (50 kg cement bags, rebar tonnage, 20 m³ concrete loads, slab thickness) and a roof/floor split model.
- **Scope disambiguation.** "The third floor" and "the whole project" are different answers, and a whole-project total is always labelled as such. Floor naming, project aliases and Arabic spelling variants are normalized before parsing.
- **Corrections layer.** Owner-approved corrections are applied at load time with the original value, the corrected value and the reason attached. The source dataset is never mutated, and every adjusted line is flagged in the answer.
- **Bilingual technical trace.** Each response returns the parsed intent, the top retrieved sources with similarity scores and the compute time, so an answer can be audited end to end.

### Routes

| Route | Purpose |
| --- | --- |
| `GET /` | Arabic RTL chat UI with worked examples |
| `GET /health` | Index size, dimension and embedding model |
| `GET /projects` | Project metadata from the index |
| `POST /ask` | `{"q": "..."}` → answer, parsed intent, sources, latency |

---

## 2. el-fara3na-rag — unit catalogue assistant

**Live:** https://el-fara3na-rag.emadabanoup0.workers.dev

A sales assistant for a real-estate developer's unit catalogue. It answers buyer questions about projects, unit types, areas, price per square metre, availability and payment plans, and routes serious buyers to WhatsApp and the project site. Arabic-first UI, mobile-first layout.

### How it works

- **Bundled Worker module.** `index.js` is assembled from four sections — `catalog.js` (generated from the catalogue source `data/units.json`), `engine.js`, `page.js`, `main.js` — and deployed as one module.
- **Workers AI bindings.** `AI` for inference, `EMBED_MODEL` = `@cf/baai/bge-m3`, `CHAT_MODEL` = `@cf/meta/llama-3.3-70b-instruct-fp8-fast`, `VECTORIZE` = `el-fara3na-units`.
- **Vectorize index.** Unit records are embedded with `bge-m3` and stored in the `el-fara3na-units` Vectorize index. `GET /search` embeds the buyer's question, runs a top-k vector query with metadata, and maps matches back to catalogue units with similarity scores, prices and deep links.
- **Grounded pricing engine.** Prices, price per m², availability and payment plans are computed from the catalogue: cash discounts, down-payment tiers, quarterly instalment counts and per-project rate cards. The language layer never writes a price — it explains one the catalogue produced.
- **Structured query API.** `/units` filters the catalogue by bedrooms (studios included), price range, project, floor and availability, and returns a normalized record per unit; `/catalogue` returns per-project aggregates (unit counts, available/sold, price and area ranges).
- **One endpoint per intent.** Detail (`/unit`), filter (`/units`), semantic (`/search`) and conversation (`/ask`) are separate routes, so the UI, a chatbot or a CRM can each call the one it needs.

### Routes

| Route | Purpose |
| --- | --- |
| `GET /` | Arabic RTL catalogue UI |
| `GET /health` | Unit and project counts, catalogue source |
| `GET /catalogue` | Per-project aggregates and notes |
| `GET /units` | Filter by `bedrooms`, `min_price`, `max_price`, `project`, `floor`, `available` |
| `GET /unit?code=VP-1-4` | One unit with its payment plans |
| `GET /search?q=&top_k=8` | Vector search over the unit index |
| `POST /ask` | `{"question": "..."}` |

---

## Stack

| Layer | Choice |
| --- | --- |
| Runtime | Cloudflare Workers, single-module, no npm dependencies |
| Embeddings | Workers AI `@cf/baai/bge-m3` (1024-d, multilingual) |
| Vector search | In-bundle cosine index (boq-rag) · Cloudflare Vectorize (el-fara3na-rag) |
| Chat model | Workers AI `@cf/meta/llama-3.3-70b-instruct-fp8-fast` (configured as `CHAT_MODEL`) |
| UI | Server-rendered Arabic RTL HTML from the Worker, no frontend framework |

## Design decisions

**Numbers are computed, language is generated.** Quantities, prices and payment plans come from the dataset and a deterministic engine. The model layer is there for language; the arithmetic stays auditable, which is what makes these assistants safe to put in front of clients and site engineers.

**Retrieval close to the compute.** boq-rag ships its vectors inside the Worker bundle so retrieval is a cold-start decode plus an in-process dot product. el-fara3na-rag uses Vectorize because its catalogue grows and is re-indexed independently of deploys.

**Arabic as a first-class input.** Normalization handles Egyptian colloquial phrasing, Arabic-Indic digits, spelling variants and project aliases before parsing, so users type the way they speak.

**No build step.** Both Workers deploy as one file with a `compatibility_date` and a small binding set recorded in `cloudflare-settings.json`.

## Deployment

Each project deploys to its own Worker. Bindings needed per project are listed in its `cloudflare-settings.json`:

- `boq-rag`: `AI`
- `el-fara3na-rag`: `AI`, `EMBED_MODEL`, `CHAT_MODEL`, `VECTORIZE` (`el-fara3na-units`)

Upload the module through the Cloudflare dashboard or with Wrangler, keeping the binding names as recorded.
