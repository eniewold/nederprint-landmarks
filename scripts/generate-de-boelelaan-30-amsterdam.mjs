// De Boelelaan 30 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "De Boelelaan 30",
  origin: [120860.88, 483165.27],
  degrees: -0.28,
  nap: -0.66,
  geoid: 43.041,
  samples: [[26.78, 18.11], [-23.22, 18.37], [-22.53, -21.13], [21.47, -19.42]],
  ids: ["0363100012102878"],
  references: [],
  parts: [
    {"name": "Oostelijk dek", "top": 8.66, "rings": [[[-22.35, -17.41], [-22.35, 18.32], [25.93, 18.33], [25.91, -1.31], [17.8, -1.31], [17.77, -17.43], [6.44, -17.44], [6.45, -18.52], [7.09, -18.53], [7.09, -22.88], [-11.67, -22.88], [-11.66, -18.52], [-11.02, -18.52], [-11.03, -17.43]]]},
    {"name": "Hofgebouw", "top": 17.66, "rings": [[[-22.35, -17.41], [-22.35, 16.0], [-10.0, 16.0], [-10.0, 1.0], [10.0, 1.0], [10.0, 18.33], [18.0, 18.33], [17.77, -17.43], [6.44, -17.44], [6.45, -18.0], [-11.03, -18.0], [-11.03, -17.43]]], "rim": true},
    {"name": "Installatieopbouw", "top": 19.16, "rings": [[[-8.0, -9.0], [-8.0, -4.0], [10.0, -4.0], [10.0, -9.0]]], "blind": true},
  ],
  facade: {"bay": 4.7, "pitch": 3.58, "sill": 0.71, "rhythm": 0, "start": 0},
  slug: "de-boelelaan-30-amsterdam",
  description: "De Boelelaan 30 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — oostelijk dek, hofgebouw, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
