// Peter van Anrooystraat 7 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Peter van Anrooystraat 7",
  origin: [119554.9, 483951.24],
  degrees: 3.1,
  nap: 0.51,
  geoid: 43.034,
  samples: [[26.77, 7.07], [-28.23, 8.55], [-25.21, 8.89], [26.49, -7.43]],
  ids: ["0363100012148130"],
  references: [],
  parts: [
    {"name": "Kantoorstrook", "top": 18.49, "rings": [[[26.14, 6.85], [26.16, -6.83], [-24.88, -6.82], [-24.89, -2.71], [-28.82, -2.71], [-28.82, 1.44], [-24.9, 1.44], [-24.91, 6.85]]], "rim": true},
    {"name": "Installatieopbouw", "top": 21.49, "rings": [[[-23.0, 1.0], [-23.0, 5.0], [-15.0, 5.0], [-15.0, 1.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 20.49, "rings": [[[-10.0, -2.0], [-10.0, 2.0], [7.0, 2.0], [7.0, -2.0]]], "blind": true},
  ],
  facade: {"bay": 4.3, "pitch": 3.68, "sill": 0.7, "rhythm": 0, "start": 0},
  slug: "peter-van-anrooystraat-7-amsterdam",
  description: "Peter van Anrooystraat 7 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorstrook, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
