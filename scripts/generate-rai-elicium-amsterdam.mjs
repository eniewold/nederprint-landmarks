// Europaplein 32–38 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "RAI Elicium",
  origin: [121114.86, 483826.88],
  degrees: -5.23,
  nap: 1.04,
  geoid: 43.031,
  samples: [[34.11, 26.59], [-33.3, 27.95], [-32.27, -27.18], [33.96, -26.65]],
  ids: ["0363100012093034"],
  references: [],
  parts: [
    {"name": "Congresgebouw", "top": 14.96, "rings": [[[33.34, 26.47], [33.32, -26.45], [-33.33, -26.43], [-33.36, 26.45]]], "rim": true},
    {"name": "Langgerekte toren", "top": 46.96, "rings": [[[-7.0, 26.46], [-7.0, -26.44], [-24.0, -26.43], [-24.0, 26.46]]], "rim": true},
    {"name": "Langslicht", "top": 16.46, "rings": [[[-1.0, -19.0], [-1.0, 19.0], [16.0, 19.0], [16.0, -19.0]]], "blind": true},
  ],
  facade: {"bay": 6.6, "pitch": 4, "sill": 0.57, "rhythm": 3, "start": 0},
  slug: "rai-elicium-amsterdam",
  description: "RAI Elicium op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — congresgebouw, langgerekte toren, langslicht. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
