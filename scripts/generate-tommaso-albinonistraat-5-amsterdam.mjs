// Tommaso Albinonistraat 5 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Tommaso Albinonistraat 5",
  origin: [120886.1, 483193.45],
  degrees: -0.34,
  nap: -0.96,
  geoid: 43.04,
  samples: [[20.09, 9.92], [2.72, -11.18], [5.71, -10.67], [20.21, -10.58]],
  ids: ["0363100012065399"],
  references: [],
  parts: [
    {"name": "Entree", "top": 5.96, "rings": [[[20.1, -9.93], [-19.95, -9.9], [-19.97, 9.99], [18.32, 10.01], [18.32, 8.78], [20.03, 8.78]]]},
    {"name": "Hoofdvolume", "top": 16.96, "rings": [[[18.32, 8.78], [20.03, 8.78], [20.1, -9.0], [-11.0, -9.0], [-11.0, 9.99], [18.32, 10.0]]], "rim": true},
    {"name": "Bovenverdieping", "top": 19.96, "rings": [[[-7.0, -7.0], [-7.0, 8.0], [19.0, 8.0], [19.0, -7.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 21.96, "rings": [[[-1.0, -1.0], [-1.0, 3.0], [9.0, 3.0], [9.0, -1.0]]], "blind": true},
  ],
  facade: {"bay": 3.8, "pitch": 4, "sill": 0.81, "rhythm": 0, "start": 0},
  slug: "tommaso-albinonistraat-5-amsterdam",
  description: "Tommaso Albinonistraat 5 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — entree, hoofdvolume, bovenverdieping, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
