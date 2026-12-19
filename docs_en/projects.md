---
title: Projects
hide:
  - navigation
---

# Projects

Research and engineering projects: geospatial data and floods, AI for science, web platforms in Python, teaching.

## GeoHydroAI

[geohydroai.org](https://geohydroai.org/), "GeoHydroAI — Flood Risk & Resilience". A geospatial analytics platform
connecting satellite observations, DEM validation, flood scenarios, hydrological models and machine learning. I founded
it to make geospatial research workflows more accessible, transparent and reproducible.

- **DEM comparison and terrain analysis** through a FastAPI REST API.
- **ICESat-2 data** comes in through NASA SlideRule, with heights converted to the EGG2015 geoid. This part follows
  domain-driven design and a hexagonal architecture: the business logic does not depend on the database, the task
  queue or HTTP.
- **Interactive maps** with Plotly Dash and Deck.gl; Terracotta serves tiles from Cloud Optimized GeoTIFFs.
- **Background jobs** run on Celery and Redis; spatial data lives in PostgreSQL with PostGIS.

Stack: FastAPI, Plotly Dash, Deck.gl, PostgreSQL/PostGIS, Celery, Redis, Terracotta, Nginx, Docker Compose.
{ .stack }

The project is supported by a **DBU Environmental Innovation Grant**: "GeoHydroAI — Data-driven Flood Risk and
Landscape Restoration for Protecting Natural and Cultural Heritage in Post-war Ukraine", by the German Federal
Environmental Foundation (DBU), with the Bavarian Environment Agency (LfU) as project partner.

Open repositories:

- [GeoHydroAI](https://github.com/NikoriakViktor/GeoHydroAI): a dashboard of DEM accuracy against ICESat-2, with
  filters by land cover (LULC), geomorphons and slope, and RMSE, MAE and bias metrics. Dash, Dask, pandas.
- [dem-analysis](https://github.com/NikoriakViktor/dem-analysis): a study of SRTM, ALOS AW3D30, Copernicus GLO-30 and
  FABDEM, aligned to EGG2015 and validated with ICESat-2 ATL08 over the Bilyi Cheremosh basin in the Ukrainian
  Carpathians.

## Floods: modelling and mapping { #floods }

### Prut Basin Flood Research

Hydrological and 2D hydraulic modelling, flood-hazard assessment and validation of elevation data in a mountainous
catchment. The results are on the [GeoHydroAI flood map](https://geohydroai.org/flood-map).

### Sentinel-1 Flood Detection

A radar-based flood mapping workflow with preprocessing, terrain correction and water classification for experimental
operational use. Code on [GitHub](https://github.com/NikoriakViktor).


## Kakhovka, 2023: research from satellite data { #kakhovka-2023 }

What happened to the former Kakhovka Reservoir after the dam was breached in 2023. The work is built on Earth
observation data, and the code is open on GitHub.

### SWOT-DNIPRO

The paper "From impounded pool to river: quantifying the post-breach reorganisation of the former Kakhovka Reservoir
from water-surface geometry": how the reservoir turned back into a river, measured from the water-surface geometry
seen by the SWOT satellite. A reproducible processing pipeline and an interactive companion app for the paper.

[Open the app](https://swot-dnipro.streamlit.app/) or read [the code on GitHub](https://github.com/NikoriakViktor/SWOT-DNIPRO).

### FloodState-EO

A daily inundation reconstruction for Kakhovka 2023: the water surface from SWOT and river gauges laid over the
terrain, with uncertainty. Checked against Sentinel-1 and ICESat-2, with U-Net experiments.

[Open the dashboard](https://floodstate-eo.streamlit.app/) or read [the code on GitHub](https://github.com/NikoriakViktor/floodstate-eo).

Stack: Python, Streamlit, SWOT, Sentinel-1 and ICESat-2 data, U-Net.
{ .stack }

## Scientific knowledge and LLMs { #scientific-ai }

One system that turns research papers into verified knowledge, and the infrastructure its models run on.

- **Paper parsing.** PDF → structured text, tables and formulas: GROBID, Nougat, PyMuPDF.
- **Knowledge graph.** Papers, citations and the links between them in Neo4j (Cypher), with semantic
  search and RAG on top (sentence-transformers, ChromaDB). This is how, for example, accuracy metrics are collected
  automatically from flood-mapping papers.
- **Models.** Local and GPU-hosted language models via vLLM and Ollama; experiments and evaluation tracked in MLflow;
  everything in Docker.

Try the [knowledge bot and paper search](https://geohydroai.org/research?tab=literature) on GeoHydroAI.
Code: [Model Runtime](https://github.com/NikoriakViktor/model-runtime) ·
[RAG for flood papers](https://github.com/NikoriakViktor/paper_satelit).

Stack: Python, GROBID, Nougat, Neo4j, RAG, vLLM, Ollama, MLflow, Docker.
{ .stack }

<span id="flood-paper-rag"></span>

## KlinMind

[klinmind.com](https://klinmind.com/), "KlinMind Academy". The Django platform I develop for online consultations
with psychologists and psychiatrists and for professional training.

- Booking consultations, online payments and Google Calendar sync.
- Video consultations.
- Several practices on their own domains run on one platform.
- Self-hosted on Hetzner.

Stack: Django, Google Calendar, self-hosted on Hetzner.
{ .stack }

## Teaching and books { #teaching }

I teach Python at Beetroot Academy: practical programming education, student mentoring, debugging and code review.
An example teaching project: [Notes Chat App](https://github.com/NikoriakViktor/notes_chat_app).

I write open books in Ukrainian. Each book stands on its own and goes from the first line of code to
a working project with tests and Docker. Text under CC BY 4.0, code under MIT.

- [Python Fundamentals](/python-fundamentals/) (in Ukrainian)
- [Data Science and Visualization](/data-science-visualization/) (in Ukrainian)
- [Notes Chat App, a Django book](/notes_chat_app/en/) (English edition)
- [News Hub, a FastAPI book](/news_hub/) (in Ukrainian)

Covers, a reading order and citations are on the [Books](books.md) page.
