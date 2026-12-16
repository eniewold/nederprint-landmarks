// Fred. Roeskestraat 99 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Fred. Roeskestraat 99",
  origin: [119233.04, 483796.66],
  degrees: 5.72,
  nap: 0.33,
  geoid: 43.037,
  samples: [[23.7, 8.77], [-23.36, 10.47], [-24.21, -8.04], [24.69, -6.4]],
  ids: ["0363100012246240"],
  references: [],
  parts: [
    {"name": "Kantoorvilla", "top": 12.67, "rings": [[[-2.16, -8.9], [-2.19, -11.34], [-9.91, -11.35], [-9.91, -8.89], [-22.42, -8.9], [-22.44, 9.24], [22.69, 9.32], [22.72, -8.87]]], "rim": true},
    {"name": "Installatieopbouw", "top": 14.67, "rings": [[[-3.0, -7.0], [-3.0, -3.0], [8.0, -3.0], [8.0, -7.0]]], "blind": true},
  ],
  facade: {"bay": 5.6, "pitch": 4.1, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "fred-roeskestraat-99-amsterdam",
  description: "Fred. Roeskestraat 99 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvilla, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
