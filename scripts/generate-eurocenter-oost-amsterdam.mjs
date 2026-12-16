// Barbara Strozzilaan 336–388 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Eurocenter Oost",
  origin: [121027.6, 483212.6],
  degrees: 0.29,
  nap: -0.7,
  geoid: 43.04,
  samples: [[29.21, 12.5], [-38.29, 12.84], [-37.89, -7.16], [20.52, -26.45]],
  ids: ["0363100012123778"],
  references: [],
  parts: [
    {"name": "Westelijk laagbouwdeel", "top": 16.7, "rings": [[[-37.88, -3.27], [-37.49, 12.32], [5.7, 11.95], [21.05, 11.48], [21.07, 11.72], [29.13, 11.68], [28.95, -5.8], [20.89, -5.72], [20.71, -25.49], [8.73, -25.34], [4.57, -3.71]]], "rim": true},
    {"name": "Zuidvleugel", "top": 34.7, "rings": [[[20.89, -5.72], [20.71, -25.49], [8.73, -25.34], [4.63, -4.0], [25.0, -4.0], [25.0, -5.76]]], "rim": true},
    {"name": "Kantoortoren", "top": 52.7, "rings": [[[-5.0, 12.04], [21.05, 11.48], [21.07, 11.72], [29.13, 11.68], [28.96, -5.0], [4.82, -5.0], [4.57, -3.71], [-5.0, -3.61]]], "rim": true},
    {"name": "Installatieopbouw", "top": 54.7, "rings": [[[4.0, -2.0], [4.0, 8.0], [20.0, 8.0], [20.0, -2.0]]], "blind": true},
  ],
  facade: {"bay": 5.2, "pitch": 3.75, "sill": 0.71, "rhythm": 2, "start": 0},
  slug: "eurocenter-oost-amsterdam",
  description: "Eurocenter Oost op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — westelijk laagbouwdeel, zuidvleugel, kantoortoren, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
