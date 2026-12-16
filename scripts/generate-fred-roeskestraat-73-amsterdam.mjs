// Fred. Roeskestraat 73 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Fred. Roeskestraat 73",
  origin: [119485.62, 483815.34],
  degrees: 3.1,
  nap: 0.73,
  geoid: 43.036,
  samples: [[20.72, 10.3], [-23.35, 10.19], [-23.49, -10.84], [20.53, -11.72]],
  ids: ["0363100012070020"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 9.77, "rings": [[[-19.7, -7.57], [-19.7, -7.16], [-23.51, -7.17], [-23.51, -1.45], [-19.7, -1.45], [-19.71, 10.23], [12.77, 10.23], [12.8, 8.75], [20.89, 8.77], [20.88, -9.94], [-11.58, -9.92], [-11.58, -11.56], [-13.83, -11.56], [-13.84, -7.56]]], "rim": true},
    {"name": "Installatieopbouw", "top": 11.27, "rings": [[[1.0, -9.0], [1.0, -6.0], [10.0, -6.0], [10.0, -9.0]]], "blind": true},
  ],
  facade: {"bay": 4, "pitch": 3.24, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "fred-roeskestraat-73-amsterdam",
  description: "Fred. Roeskestraat 73 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
