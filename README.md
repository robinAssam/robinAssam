<img src="assets/header.svg" width="100%" alt="Ahmed Assam (Robin). Knowledge graphs for Dutch statutory law and football analytics. An animated graph moves between linked law articles and a passing network on a pitch.">

I build systems that turn dense material, such as statutory law or match video, into something you can explore and question. 

[LinkedIn](https://www.linkedin.com/in/ahmed-mukhtar-852534259/)

## Selected work

### [Article Relationship Model](https://github.com/robinAssam/article-relationship-model)

Search Dutch medical liability law with an everyday question and see why each article was found. Articles are split into their smallest legal units and connected in a graph, with a test set of 395 questions drawn from real court judgments. Work in progress.

[Live demo](https://statute-navigator.streamlit.app) (password protected) · [Method](https://github.com/robinAssam/article-relationship-model/blob/main/docs/methodology/README.md)

<img src="assets/statute-navigator.gif" width="100%" alt="The app's start page, then the articles found for a hospital sued for a doctor's error, why the best one scored 0.92, and a network of linked articles">

### [Football Alternative Scenarios](https://github.com/robinAssam/football-alternative-scenarios)

Turn a football clip into a bird's-eye view, pause it, and compare the pass that was played with safer or more valuable ones. Players and ball are tracked from the video, and each pass gets a chance of arriving with an uncertainty range. Work in progress, tried on three clips from one ground so far.

The pass model builds on my [pitch-control model](https://github.com/robinAssam/spearman-pitch-control), written from scratch and about 30 times faster than the reference implementation it was validated against.

[Live demo](https://football-alternative-scenarios.onrender.com) (can take a minute to wake up) · [Tracking](https://github.com/robinAssam/football-alternative-scenarios/blob/main/docs/methodology/06_tracking.md) · [Pass model](https://github.com/robinAssam/football-alternative-scenarios/blob/main/docs/methodology/04_pass_model.md)

<img src="assets/football-alternative-scenarios.gif" width="100%" alt="The match video above a 2D pitch that follows it, then a suggested pass compared with the real one, and which team controls each part of the pitch">

<sub>Match video: <a href="https://huggingface.co/datasets/atomscott/soccertrack-v2">SoccerTrack v2</a>, CC BY 4.0</sub>

## How they work

<img src="assets/how-they-work.svg" width="100%" alt="Article Relationship Model: law text is split into atoms, linked in a graph and searched for ranked articles with reasons. Football Alternative Scenarios: match video is tracked, mapped to a 2D pitch and used to compare passes.">

## Tools

| Area | Used in these projects |
|:--|:--|
| Data and modelling | Python, NumPy, pandas, SciPy, scikit-learn |
| Language and retrieval | Anthropic API, sentence-transformers, BM25 |
| Computer vision | OpenCV, ONNX Runtime, RF-DETR, ByteTrack |
| Graphs | NetworkX |
| Visualisation | Matplotlib, Plotly |
| Apps and deployment | FastAPI, React, TypeScript, Streamlit, Docker |
| Testing and notebooks | pytest, GitHub Actions, Jupyter |
