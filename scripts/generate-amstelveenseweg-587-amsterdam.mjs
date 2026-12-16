// Amstelveenseweg 587 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 587",
  origin: [118913.61, 482950.38],
  degrees: 0.17,
  nap: 0.45,
  geoid: 43.05,
  samples: [[8.19, 17.35], [-8.31, 17.89], [-7.92, -18.61], [5.58, -19.65]],
  ids: ["0363100012246121"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 7.05, "rings": [[[-7.7, 17.44], [7.37, 17.44], [7.34, -18.61], [-1.65, -18.58], [-1.66, -15.62], [-7.67, -15.6]]], "rim": true},
  ],
  facade: {"bay": 4, "pitch": 3.3, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "amstelveenseweg-587-amsterdam",
  description: "Amstelveenseweg 587 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
