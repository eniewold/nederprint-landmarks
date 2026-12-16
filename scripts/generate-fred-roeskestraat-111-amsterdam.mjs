// Fred. Roeskestraat 111 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Fred. Roeskestraat 111",
  origin: [119084.17, 483777.57],
  degrees: 5.52,
  nap: 0.68,
  geoid: 43.038,
  samples: [[10.77, 6.67], [-10.27, 7.2], [-10.63, -6.83], [9.92, -7.31]],
  ids: ["0363100012246285"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 10.32, "rings": [[[9.96, -6.47], [-9.97, -6.48], [-10.13, 6.33], [9.96, 6.47]]], "rim": true},
  ],
  facade: {"bay": 4.7, "pitch": 3.5, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "fred-roeskestraat-111-amsterdam",
  description: "Fred. Roeskestraat 111 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
