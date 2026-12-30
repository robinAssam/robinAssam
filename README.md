<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
  <img src="assets/header-light.svg" width="100%" alt="Ahmed Mukhtar (Robin). Knowledge graphs for Dutch statutory law and football analytics. An animated graph moves between linked law articles and a passing network on a pitch.">
</picture>

I build systems that turn dense material, such as statutory law, match video or a full season of event data, into something you can explore and question. Each project is documented step by step and evaluated, including where it falls short.

[LinkedIn](https://www.linkedin.com/in/ahmed-mukhtar-852534259/)

## Selected work

### [Article Relationship Model](https://github.com/robinAssam/article-relationship-model)

Search Dutch medical liability law with an everyday question and see why each article was found. Articles are split into their smallest legal units and connected in a graph, with a test set of 395 questions drawn from real court judgments. Work in progress.

[Method](https://github.com/robinAssam/article-relationship-model/blob/main/docs/methodology/README.md)

<img src="https://raw.githubusercontent.com/robinAssam/article-relationship-model/main/docs/screenshots/app_search.png" width="100%" alt="Articles ranked for a question about a hospital sued for a doctor's error, with a match score for each article">

### [Football Alternative Scenarios](https://github.com/robinAssam/football-alternative-scenarios)

Turn a football clip into a bird's-eye view, pause it, and compare the pass that was played with safer or more valuable ones. Players and ball are tracked from the video, and each pass gets a chance of arriving with an uncertainty range. Work in progress, on one clip so far.

The pass model builds on my [pitch-control model](https://github.com/robinAssam/spearman-pitch-control), written from scratch and about 30 times faster than the reference implementation it was validated against.

[Live demo](https://football-alternative-scenarios.onrender.com) (can take a minute to wake up) · [Tracking](https://github.com/robinAssam/football-alternative-scenarios/blob/main/docs/methodology/06_tracking.md) · [Pass model](https://github.com/robinAssam/football-alternative-scenarios/blob/main/docs/methodology/04_pass_model.md)

<img src="https://raw.githubusercontent.com/robinAssam/football-alternative-scenarios/main/docs/images/our_tracking.jpg" width="75%" alt="The match video beside a 2D pitch, with an imagined pass compared with the real one">

### [Match Event Search](https://github.com/robinAssam/match-event-search)

Search a football season in plain English. 137,765 StatsBomb events from Leverkusen's 2023/24 season, tagged, linked in a graph and queried through a validated JSON format.

[Live demo](https://match-event-search.streamlit.app/) · [How it was evaluated](https://github.com/robinAssam/match-event-search/blob/main/docs/methodology/07_evaluation.md)

<img src="https://raw.githubusercontent.com/robinAssam/match-event-search/main/docs/images/demo.gif" width="100%" alt="Asking a question, stepping through a goal on the pitch, and finding similar situations">

## Results

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/results-dark.svg">
  <img src="assets/results-light.svg" width="100%" alt="Article Relationship Model: 30 of 87 articles annotated. Football Alternative Scenarios, automatic tracking on the first clip: 99% of players within 4 m of their label, ball detected in 93% of frames. Match Event Search: LLM parser 30 of 31 questions correct, rule-based baseline 19 of 31.">
</picture>

## Tools

| Area | Used in these projects |
|:--|:--|
| Data and modelling | Python, NumPy, pandas, SciPy, scikit-learn |
| Language and retrieval | Anthropic API, spaCy, sentence-transformers, BM25 |
| Computer vision | OpenCV, ONNX Runtime, RF-DETR, ByteTrack |
| Graphs | NetworkX |
| Visualisation | Matplotlib, mplsoccer, Plotly |
| Apps and deployment | FastAPI, React, TypeScript, Streamlit, Docker |
| Testing and notebooks | pytest, GitHub Actions, Jupyter |
