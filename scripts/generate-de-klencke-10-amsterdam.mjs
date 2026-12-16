// De Klencke 10 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "De Klencke 10",
  origin: [120804.85, 483021.64],
  degrees: -0.17,
  nap: -0.74,
  geoid: 43.043,
  samples: [[5.26, 45.63], [-36.74, 45.5], [-10.97, -43.42], [34.53, -43.79]],
  ids: ["0363100012143167"],
  references: [],
  parts: [
    {"name": "Twee paviljoens", "top": 10.74, "rings": [[[-9.83, -5.41], [-9.5, 8.05], [-35.86, 8.16], [-35.87, 45.57], [1.53, 45.56], [1.64, 14.37], [3.04, 14.37], [3.04, 15.1], [4.24, 14.98], [3.96, 1.52], [28.17, 1.52], [28.17, 1.12], [32.8, 1.09], [32.82, 1.51], [33.9, 1.42], [34.01, 0.33], [33.59, 0.32], [33.6, -4.32], [34.01, -4.32], [33.9, -43.2], [-7.11, -43.2], [-7.22, -4.74], [-8.63, -4.73], [-8.63, -5.52]]], "rim": true},
    {"name": "Verbindingskern", "top": 14.74, "rings": [[[-8.63, -5.0], [-9.82, -5.0], [-9.5, 8.05], [-10.0, 8.05], [-10.0, 16.0], [1.63, 16.0], [1.64, 14.37], [3.04, 14.37], [3.05, 16.67], [4.0, 16.67], [4.0, -5.0], [-7.22, -5.0], [-7.22, -4.74], [-8.63, -4.73]]], "rim": true},
    {"name": "Installatieopbouw", "top": 12.74, "rings": [[[-24.0, 23.0], [-24.0, 33.0], [-12.0, 33.0], [-12.0, 23.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 12.74, "rings": [[[5.0, -30.0], [5.0, -12.0], [20.0, -12.0], [20.0, -30.0]]], "blind": true},
  ],
  facade: {"bay": 4.65, "pitch": 3.5, "sill": 0.9, "rhythm": 0, "start": 0},
  slug: "de-klencke-10-amsterdam",
  description: "De Klencke 10 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — twee paviljoens, verbindingskern, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
