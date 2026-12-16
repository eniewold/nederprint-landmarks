// Fred. Roeskestraat 109 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Fred. Roeskestraat 109",
  origin: [119108.08, 483782.61],
  degrees: 5.53,
  nap: 0.17,
  geoid: 43.038,
  samples: [[6.62, 9.55], [6.83, 6.51], [8.37, 6.87], [8.87, 6.82]],
  ids: ["0363100012246284"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 13.13, "rings": [[[5.64, -9.08], [-5.45, -9.22], [-5.66, 9.2], [5.47, 9.2]]], "rim": true},
  ],
  facade: {"bay": 3.1, "pitch": 4.2, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "fred-roeskestraat-109-amsterdam",
  description: "Fred. Roeskestraat 109 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
