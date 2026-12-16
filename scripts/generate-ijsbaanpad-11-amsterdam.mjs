// IJsbaanpad 11 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "IJsbaanpad 11",
  origin: [118705.36, 483786.35],
  degrees: 11.53,
  nap: 0.94,
  geoid: 43.039,
  samples: [[8.41, 1.75], [5.65, -1.77], [-6.93, -8.38], [5.43, -7.84]],
  ids: ["0363100012081634"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 17.06, "rings": [[[4.42, -7.58], [4.42, -7.92], [-6.44, -7.93], [-6.44, -2.2], [-3.45, -2.22], [-3.45, 9.05], [4.44, 9.15], [4.44, 8.81], [4.78, 8.81], [4.76, -7.58]]], "rim": true},
  ],
  facade: {"bay": 3.4, "pitch": 3.4, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "ijsbaanpad-11-amsterdam",
  description: "IJsbaanpad 11 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
