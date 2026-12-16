// Amstelveenseweg 638–682 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 638–682",
  origin: [118795.1, 483014.9],
  degrees: 1.96,
  nap: -0.24,
  geoid: 43.049,
  samples: [[57.9, -37.65], [-65.86, 30.12], [-56.02, -33.25], [54.4, -37.53]],
  ids: ["0363100012075627"],
  references: [],
  parts: [
    {"name": "Binnenplein", "top": 6.24, "rings": [[[59.28, -36.55], [-54.6, -32.93], [-65.92, 35.46], [61.44, 31.38]]]},
    {"name": "Omsluitende vleugels", "top": 15.24, "rings": [[[59.28, -36.55], [-54.6, -32.93], [-65.92, 35.46], [61.44, 31.38]], [[-40.0, 19.0], [-40.0, -19.0], [45.0, -19.0], [45.0, 19.0]]], "rim": true},
    {"name": "Noord- en oostgevel", "top": 18.24, "rings": [[[-65.92, 35.46], [61.44, 31.38], [59.28, -36.55], [45.0, -36.1], [45.0, 19.0], [-40.0, 19.0], [-40.0, 12.0], [-62.04, 12.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 21.24, "rings": [[[46.0, 16.0], [46.0, 24.0], [55.0, 24.0], [55.0, 16.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 20.24, "rings": [[[-58.0, 22.0], [-58.0, 27.0], [-49.0, 27.0], [-49.0, 22.0]]], "blind": true},
  ],
  facade: {"bay": 6, "pitch": 3.56, "sill": 0.84, "rhythm": 3, "start": 0},
  slug: "amstelveenseweg-638-682-amsterdam",
  description: "Amstelveenseweg 638–682 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — binnenplein, omsluitende vleugels, noord- en oostgevel, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
