// Jachthavenweg 112 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Jachthavenweg 112",
  origin: [118606.03, 483300.66],
  degrees: -7.69,
  nap: 0.29,
  geoid: 43.046,
  samples: [[17.7, 31.24], [3.92, 32.41], [-6.48, -32.57], [14.52, -23.68]],
  ids: ["0363100012158558"],
  references: [],
  parts: [
    {"name": "Parkeerdek", "top": 1.71, "rings": [[[3.05, 28.89], [2.98, 26.44], [14.23, 29.92], [18.38, 16.57], [12.18, 14.61], [11.74, -20.89], [4.44, -20.79], [4.41, -22.96], [-3.58, -22.86], [-3.7, -30.43], [-14.88, -30.28], [-14.34, 9.71], [-4.88, 9.61], [-4.53, 31.44]]]},
    {"name": "Kantoorvleugel", "top": 10.71, "rings": [[[3.05, 28.89], [2.98, 26.44], [14.23, 29.92], [18.38, 16.57], [12.18, 14.61], [11.74, -20.89], [4.44, -20.79], [4.41, -22.96], [-3.0, -22.87], [-3.0, 30.92]]], "rim": true},
    {"name": "Noordelijke verdieping", "top": 14.71, "rings": [[[3.05, 28.89], [2.98, 26.44], [14.23, 29.92], [18.38, 16.57], [12.18, 14.61], [11.97, -2.0], [-3.0, -2.0], [-3.0, 30.92]]], "rim": true},
    {"name": "Installatieopbouw", "top": 15.71, "rings": [[[-1.0, 12.0], [-1.0, 17.0], [8.0, 17.0], [8.0, 12.0]]], "blind": true},
  ],
  facade: {"bay": 4.4, "pitch": 3.55, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "jachthavenweg-112-amsterdam",
  description: "Jachthavenweg 112 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — parkeerdek, kantoorvleugel, noordelijke verdieping, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
