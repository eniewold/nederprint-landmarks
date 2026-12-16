// Prinses Amaliaplein 3 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Prinses Amaliaplein 3",
  origin: [120052.18, 483840.91],
  degrees: 3.12,
  nap: 0.56,
  geoid: 43.034,
  samples: [[43.5, 25.01], [-42.65, 24.7], [-42.35, -24.89], [42.74, -25.52]],
  ids: ["0363100012146482"],
  references: [],
  parts: [
    {"name": "Binnenplein", "top": 2.44, "rings": [[[-41.95, 24.67], [43.02, 24.54], [43.0, -24.64], [29.09, -24.66], [29.09, -24.97], [-41.01, -25.01], [-41.01, -24.71], [-41.63, -24.7], [-41.64, -24.08], [-41.94, -24.08]], [[11.16, -3.1], [11.17, -8.91], [29.28, -8.88], [27.21, -3.07]]]},
    {"name": "Driezijdige hofgevel", "top": 11.44, "rings": [[[-41.94, -24.08], [-41.95, 24.67], [10.0, 24.59], [10.0, 13.0], [-26.0, 13.0], [-26.0, -9.0], [29.0, -9.0], [29.0, -24.97], [-41.01, -25.01], [-41.01, -24.71], [-41.63, -24.7], [-41.64, -24.08]]], "rim": true},
    {"name": "Hoekvolume", "top": 14.44, "rings": [[[-41.94, -24.08], [-41.94, -9.0], [-27.0, -9.0], [-27.0, -25.0], [-41.01, -25.01], [-41.01, -24.71], [-41.63, -24.7], [-41.64, -24.08]]]},
    {"name": "Installatieopbouw", "top": 14.44, "rings": [[[-18.0, 16.0], [-18.0, 21.0], [-10.0, 21.0], [-10.0, 16.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 14.44, "rings": [[[4.0, -21.0], [4.0, -14.0], [16.0, -14.0], [16.0, -21.0]]], "blind": true},
    {"name": "Entree", "top": 12.44, "rings": [[[-6.0, -5.0], [-6.0, 7.0], [4.0, 7.0], [4.0, -5.0]]]},
  ],
  facade: {"bay": 4.6, "pitch": 3.7, "sill": 0.76, "rhythm": 0, "start": 0},
  slug: "prinses-amaliaplein-3-amsterdam",
  description: "Prinses Amaliaplein 3 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — binnenplein, driezijdige hofgevel, hoekvolume, installatieopbouw, entree. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
