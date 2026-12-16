// Amstelveenseweg 500 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "ING House",
  origin: [118742.27, 483382.17],
  degrees: 4.5,
  nap: 1.24,
  geoid: 43.045,
  samples: [[43.39, 16.23], [-72.2, -5.77], [-69.48, -9.5], [65.92, -16.14]],
  ids: ["0363100012068127"],
  references: [],
  parts: [
    {"name": "Oplopende neus", "top": 35.76, "rings": [[[-53.11, -13.84], [-59.32, -12.58], [-60.91, -10.1], [-69.54, -8.09], [-70.63, -4.51], [-71.06, -0.92], [-70.63, 4.41], [-69.53, 8.04], [-60.92, 10.05], [-59.31, 12.6], [-53.01, 13.76], [0.0, 13.8], [0.0, -13.85]]], "plane": [0.23, 0, 35.26]},
    {"name": "Hoge achterbouw", "top": 47.16, "rings": [[[66.93, 13.84], [66.99, -13.85], [-2.0, -13.85], [-2.0, 13.8]]], "rim": true},
    {"name": "Technische kroon", "top": 48.76, "rings": [[[4.0, -10.0], [4.0, 10.0], [62.0, 10.0], [62.0, -10.0]]], "rim": true, "blind": true},
    {"name": "Installatieopbouw", "top": 49.76, "rings": [[[11.0, -5.0], [11.0, 6.0], [19.0, 6.0], [19.0, -5.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 49.76, "rings": [[[33.0, -5.0], [33.0, 6.0], [41.0, 6.0], [41.0, -5.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 49.76, "rings": [[[49.0, -5.0], [49.0, 6.0], [57.0, 6.0], [57.0, -5.0]]], "blind": true},
  ],
  facade: {"bay": 6.65, "pitch": 3.82, "sill": 0.48, "rhythm": 2, "start": 10.6},
  columns: true,
  slug: "ing-house-amsterdam",
  description: "ING House op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — oplopende neus, hoge achterbouw, technische kroon, installatieopbouw. Schuine portalen onder het dek. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
