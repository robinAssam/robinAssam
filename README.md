<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
  <img src="assets/header-light.svg" width="100%" alt="Robin Assam. Knowledge graphs for Dutch statutory law and football analytics. An animated graph moves between linked law articles and a passing network on a pitch.">
</picture>

I build systems that turn dense material, such as statutory law or a full season of match data, into something you can question in plain language. Each project is documented step by step and evaluated, including where it falls short.

## Selected work

### [Article Relationship Model](https://github.com/robinAssam/article-relationship-model)

Search Dutch medical liability law with an everyday question and see why each article was found. Articles are split into their smallest legal units and connected in a graph, with a test set of 395 questions drawn from real court judgments. Work in progress.

[Method](https://github.com/robinAssam/article-relationship-model/blob/main/docs/methodology/README.md)

<img src="https://raw.githubusercontent.com/robinAssam/article-relationship-model/main/docs/screenshots/app_search.png" width="100%" alt="Articles ranked for a question about a hospital sued for a doctor's error, with a match score for each article">

### [Match Event Search](https://github.com/robinAssam/match-event-search)

Search a football season in plain English. 137,765 StatsBomb events from Leverkusen's 2023/24 season, tagged, linked in a graph and queried through a validated JSON format.

[Live demo](https://match-event-search.streamlit.app/) · [How it was evaluated](https://github.com/robinAssam/match-event-search/blob/main/docs/methodology/07_evaluation.md)

<img src="https://raw.githubusercontent.com/robinAssam/match-event-search/main/docs/images/demo.gif" width="100%" alt="Asking a question, stepping through a goal on the pitch, and finding similar situations">

### [Spearman Pitch Control](https://github.com/robinAssam/spearman-pitch-control)

Which team would win the ball at every spot on the pitch, computed from tracking data. Built from scratch, matched to a reference implementation within 0.000001, and about 30 times faster.

[Method](https://github.com/robinAssam/spearman-pitch-control/blob/main/docs/methodology/03_pitch_control.md) · [Validation](https://github.com/robinAssam/spearman-pitch-control/blob/main/docs/methodology/04_validation.md)

<img src="https://raw.githubusercontent.com/robinAssam/spearman-pitch-control/main/outputs/animations/game2_goal2.gif" width="100%" alt="A counter-attack goal with the pitch-control surface: blue where Home would win the ball, orange where Away would">

## Results

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/results-dark.svg">
  <img src="assets/results-light.svg" width="100%" alt="Article Relationship Model: 30 of 87 articles annotated. Match Event Search: LLM parser 30 of 31 questions correct, rule-based baseline 19 of 31. Pitch Control: 99% of passes arrived where the model gave 0.8 or more control, 61% where it gave 0.4 to 0.6 (one match).">
</picture>

## Tools

| Area | Used in these projects |
|:--|:--|
| Data and modelling | Python, NumPy, pandas, SciPy, scikit-learn |
| Language and retrieval | Anthropic API, spaCy, sentence-transformers, BM25 |
| Graphs | NetworkX |
| Visualisation and apps | Matplotlib, mplsoccer, Plotly, Streamlit |
| Testing and notebooks | pytest, Jupyter |
