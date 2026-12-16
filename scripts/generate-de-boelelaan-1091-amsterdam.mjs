// De Boelelaan 1091 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "De Boelelaan 1091",
  origin: [119493.77, 482998.63],
  degrees: -0.33,
  nap: -0.6,
  geoid: 43.047,
  samples: [[22.42, 10.75], [-22.08, 10.49], [-21.46, -11.0], [22.54, -10.75]],
  ids: ["0363100012075563"],
  references: [],
  parts: [
    {"name": "Lage kantoorstrook", "top": 7.1, "rings": [[[19.57, 2.36], [19.58, -2.27], [21.98, -2.26], [21.96, -10.24], [-21.42, -10.3], [-21.42, 10.28], [21.99, 10.24], [21.95, 2.37]]], "rim": true},
    {"name": "Installatieopbouw", "top": 8.3, "rings": [[[1.0, -1.0], [1.0, 3.0], [6.0, 3.0], [6.0, -1.0]]], "blind": true},
  ],
  facade: {"bay": 4.2, "pitch": 3.35, "sill": 0.81, "rhythm": 0, "start": 0},
  slug: "de-boelelaan-1091-amsterdam",
  description: "De Boelelaan 1091 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — lage kantoorstrook, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
