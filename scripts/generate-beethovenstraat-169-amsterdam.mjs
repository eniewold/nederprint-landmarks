// Beethovenstraat 169 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Beethovenstraat 169",
  origin: [120256.35, 483953.21],
  degrees: 3.21,
  nap: 0.59,
  geoid: 43.032,
  samples: [[4.87, 8.28], [-4.11, 8.78], [-4.1, -8.74], [4.42, -8.72]],
  ids: ["0363100012140795"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 6.71, "rings": [[[-2.79, -7.76], [-2.79, -8.05], [-4.24, -8.06], [-4.22, 8.07], [-2.77, 8.07], [-2.77, 7.77], [4.25, 7.77], [4.28, -7.74]]], "rim": true},
  ],
  facade: {"bay": 3.15, "pitch": 3.25, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "beethovenstraat-169-amsterdam",
  description: "Beethovenstraat 169 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
