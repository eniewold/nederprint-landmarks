// Gustav Mahlerlaan 999 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Gustav Mahlerlaan 999",
  origin: [119762.77, 483277.83],
  degrees: -0.14,
  nap: -0.6,
  geoid: 43.043,
  samples: [[23.41, 26.98], [-22.59, 27.86], [-22.95, -27.64], [23.05, -27.52]],
  ids: ["0363100012242116"],
  references: [],
  parts: [
    {"name": "Hof", "top": 7.6, "rings": [[[-5.58, -27.19], [-22.56, -27.0], [-22.54, 27.01], [22.46, 27.01], [22.66, -26.66], [22.15, -27.2], [5.52, -27.19], [5.42, -26.79], [2.99, -26.78], [2.88, -27.19], [-2.93, -27.19], [-3.04, -26.88], [-5.46, -26.87]]]},
    {"name": "Zuidelijke straatwand", "top": 31.6, "rings": [[[-5.58, -27.19], [-22.56, -27.0], [-22.55, -13.0], [22.61, -13.0], [22.66, -26.66], [22.15, -27.2], [5.52, -27.19], [5.42, -26.79], [2.99, -26.78], [2.88, -27.19], [-2.93, -27.19], [-3.04, -26.88], [-5.46, -26.87]]], "rim": true},
    {"name": "Noordelijke woontoren", "top": 77.6, "rings": [[[-22.54, 27.01], [22.46, 27.01], [22.52, 11.0], [-22.55, 11.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 79.15, "rings": [[[-16.0, 14.0], [-16.0, 23.0], [-5.0, 23.0], [-5.0, 14.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 79.15, "rings": [[[5.0, 14.0], [5.0, 23.0], [16.0, 23.0], [16.0, 14.0]]], "blind": true},
  ],
  facade: {"bay": 3.64, "pitch": 3.21, "sill": 0.61, "rhythm": 4, "start": 0},
  slug: "gustav-mahlerlaan-999-amsterdam",
  description: "Gustav Mahlerlaan 999 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — hof, zuidelijke straatwand, noordelijke woontoren, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
