// Gustav Mahlerlaan 300–318 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Gustav Mahlerlaan 300–318",
  origin: [119759.23, 483362.46],
  degrees: 3.41,
  nap: -0.63,
  geoid: 43.042,
  samples: [[25.28, -13.24], [-29.28, -21.01], [-26.52, -25.18], [25.53, -25.77]],
  ids: ["0363100012101729"],
  references: [],
  parts: [
    {"name": "Laag hof", "top": 6.63, "rings": [[[24.21, -7.94], [24.55, -7.94], [24.5, -25.08], [-26.47, -21.9], [-26.3, 19.88], [24.75, 26.9], [24.59, 2.57], [24.25, 2.58]]]},
    {"name": "Omlopend kantoor", "top": 30.63, "rings": [[[-26.3, 19.88], [24.75, 26.9], [24.59, 2.57], [24.25, 2.58], [24.21, -7.94], [24.55, -7.94], [24.5, -25.08], [-12.0, -22.8], [-12.0, -7.0], [9.0, -7.0], [9.0, 8.0], [-26.35, 8.0]]], "rim": true},
    {"name": "Westentree", "top": 12.63, "rings": [[[-26.47, -21.9], [-26.4, -6.0], [-12.0, -6.0], [-12.0, -22.8]]], "rim": true},
    {"name": "Installatieopbouw", "top": 32.63, "rings": [[[13.0, -13.0], [13.0, 7.0], [20.0, 7.0], [20.0, -13.0]]], "blind": true},
  ],
  facade: {"bay": 4.2, "pitch": 3.74, "sill": 0.47, "rhythm": 3, "start": 0},
  slug: "gustav-mahlerlaan-300-318-amsterdam",
  description: "Gustav Mahlerlaan 300–318 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — laag hof, omlopend kantoor, westentree, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
