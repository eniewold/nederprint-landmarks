// Fred. Roeskestraat 113 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Fred. Roeskestraat 113",
  origin: [119063.14, 483780.08],
  degrees: 5.47,
  nap: 0.67,
  geoid: 43.038,
  samples: [[4.75, 11.77], [-5.34, 11.23], [-5.45, -10.86], [4.5, -11.81]],
  ids: ["0363100012246283"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 11.33, "rings": [[[4.71, -11.0], [-4.56, -11.01], [-4.72, 10.85], [4.73, 10.99]]], "rim": true},
  ],
  facade: {"bay": 3, "pitch": 3.7, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "fred-roeskestraat-113-amsterdam",
  description: "Fred. Roeskestraat 113 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
