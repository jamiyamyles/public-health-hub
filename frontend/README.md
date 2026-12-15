# Public Health Intelligence Hub (frontend prototype)

Run: open the folder in VS Code, install the Live Server extension, right-click index.html > Open with Live Server.

- js/data.js: all placeholder data. Replace with MDH/CDC/database responses. Power BI links go in DATA.powerbi.
- js/components.js: reusable components (StatCard, DiseaseCard, VizContainer, ActionCard, HeroGraph).
- js/views.js: pages (Home, Diseases, Detail, Stub).
- js/router.js: hash routing, menu, search. Must load last.

Load order in index.html matters: data, components, views, router.
All statistics are placeholders, not real data.
