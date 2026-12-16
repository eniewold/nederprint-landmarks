// Minervalaan 110 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Minervalaan 110",
  origin: [119923.91, 483954.47],
  degrees: 2.95,
  nap: 0.64,
  geoid: 43.033,
  samples: [[9.2, 6.82], [-9.8, 7.29], [-9.55, -7.24], [4.88, -8.98]],
  ids: ["0363100012082956"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 7.36, "rings": [[[-8.34, 6.52], [4.44, 6.52], [4.44, 3.29], [7.44, 3.28], [7.32, -5.51], [0.81, -5.48], [0.8, -7.32], [-5.92, -7.33], [-5.93, -0.9], [-4.56, -0.9], [-4.57, 2.91], [-8.33, 2.91]]], "rim": true},
    {"name": "Installatieopbouw", "top": 8.61, "rings": [[[-2.0, -4.0], [-2.0, 1.0], [2.0, 1.0], [2.0, -4.0]]], "blind": true},
  ],
  facade: {"bay": 3, "pitch": 3.6, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "minervalaan-110-amsterdam",
  description: "Minervalaan 110 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
