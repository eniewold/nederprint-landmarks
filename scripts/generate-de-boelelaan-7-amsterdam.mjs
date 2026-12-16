// De Boelelaan 7 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "De Boelelaan 7",
  origin: [120865.7, 483056.5],
  degrees: -0.19,
  nap: -0.67,
  geoid: 43.042,
  samples: [[56.04, 3.44], [-51.48, 7.58], [-51.92, -7.92], [52.58, -8.08]],
  ids: ["0363100012123762"],
  references: [],
  parts: [
    {"name": "Tweezijdig gepunte kantoorstrook", "top": 36.67, "rings": [[[47.27, 7.05], [54.29, 0.02], [54.28, -0.87], [47.37, -7.73], [4.13, -7.74], [3.48, -8.08], [-3.46, -8.1], [-5.25, -9.91], [-7.3, -7.84], [-46.94, -7.76], [-53.8, -0.73], [-53.86, 0.08], [-46.83, 6.97], [-18.04, 7.01], [-17.98, 9.91], [5.68, 9.84], [5.68, 9.28], [7.79, 7.14]]], "rim": true},
    {"name": "Installatieopbouw", "top": 39.67, "rings": [[[-38.0, -4.0], [-38.0, 4.0], [-22.0, 4.0], [-22.0, -4.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 39.67, "rings": [[[-7.0, -4.0], [-7.0, 4.0], [9.0, 4.0], [9.0, -4.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 39.67, "rings": [[[22.0, -4.0], [22.0, 4.0], [38.0, 4.0], [38.0, -4.0]]], "blind": true},
  ],
  facade: {"bay": 6.85, "pitch": 3.68, "sill": 0.56, "rhythm": 3, "start": 0},
  slug: "de-boelelaan-7-amsterdam",
  description: "De Boelelaan 7 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — tweezijdig gepunte kantoorstrook, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
