// De Boelelaan 28 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "De Boelelaan 28",
  origin: [120897.31, 483151.85],
  degrees: -0.37,
  nap: -0.86,
  geoid: 43.041,
  samples: [[9.24, 31.46], [-8.26, 30.85], [-10.89, -26.17], [9.11, -26.04]],
  ids: ["0363100012062335"],
  references: [],
  parts: [
    {"name": "Smalle kantoorvleugel", "top": 14.86, "rings": [[[1.64, 28.94], [1.63, 31.58], [8.29, 31.6], [8.4, -25.78], [-10.28, -25.81], [-10.27, 7.36], [-4.88, 7.36], [-4.92, 28.94]]], "rim": true},
    {"name": "Lange kern", "top": 16.86, "rings": [[[-2.0, -24.0], [-2.0, 13.0], [1.0, 13.0], [1.0, -24.0]]], "blind": true},
  ],
  facade: {"bay": 3.68, "pitch": 3.68, "sill": 0.48, "rhythm": 3, "start": 0},
  slug: "de-boelelaan-28-amsterdam",
  description: "De Boelelaan 28 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — smalle kantoorvleugel, lange kern. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
