// Fred. Roeskestraat 115 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Fred. Roeskestraat 115",
  origin: [118996.54, 483771.46],
  degrees: 3.07,
  nap: 0.74,
  geoid: 43.039,
  samples: [[46.37, 20.34], [-44.74, 20.72], [-45.13, -23.83], [46.69, -20.24]],
  ids: ["0363100012142901"],
  references: [],
  parts: [
    {"name": "Lage oostvleugel", "top": 11.26, "rings": [[[46.44, 19.31], [46.47, -18.45], [-29.14, -18.32], [-29.16, -23.9], [-44.47, -23.89], [-44.56, 20.02], [-29.16, 20.15], [-29.16, 19.24]]], "rim": true},
    {"name": "Westelijke hoofdvleugel", "top": 19.76, "rings": [[[-44.56, 20.02], [-29.16, 20.15], [-29.16, 19.24], [14.0, 19.28], [14.0, -18.39], [-44.48, -18.5]]], "rim": true},
  ],
  facade: {"bay": 4.45, "pitch": 3.95, "sill": 0.5, "rhythm": 2, "start": 0},
  slug: "fred-roeskestraat-115-amsterdam",
  description: "Fred. Roeskestraat 115 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — lage oostvleugel, westelijke hoofdvleugel. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
