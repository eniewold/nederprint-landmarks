// De Boelelaan 32 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "De Boelelaan 32",
  origin: [120819.06, 483155.85],
  degrees: -0.31,
  nap: -0.74,
  geoid: 43.041,
  samples: [[14.54, 27.98], [-24.97, 28.77], [-19.15, -29.7], [14.35, -29.52]],
  ids: ["0363100012079218"],
  references: [],
  parts: [
    {"name": "Noordwestvleugel", "top": 9.74, "rings": [[[13.51, -29.63], [-15.42, -29.63], [-15.42, -14.65], [-1.22, -14.65], [-1.23, 15.19], [-25.49, 15.19], [-25.49, 25.87], [-1.24, 25.88], [-1.24, 28.22], [13.5, 28.17]]]},
    {"name": "Haaks hoofdgebouw", "top": 14.74, "rings": [[[-1.22, -14.0], [-1.0, -14.0], [-1.0, 28.22], [13.5, 28.17], [13.51, -29.63], [-15.42, -29.63], [-15.42, -14.65], [-1.22, -14.65]]], "rim": true},
    {"name": "Installatieopbouw", "top": 17.74, "rings": [[[0.0, -23.0], [0.0, -16.0], [9.0, -16.0], [9.0, -23.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 17.74, "rings": [[[2.0, 14.0], [2.0, 23.0], [11.0, 23.0], [11.0, 14.0]]], "blind": true},
  ],
  facade: {"bay": 3.83, "pitch": 3.66, "sill": 0.57, "rhythm": 0, "start": 0},
  slug: "de-boelelaan-32-amsterdam",
  description: "De Boelelaan 32 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — noordwestvleugel, haaks hoofdgebouw, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
