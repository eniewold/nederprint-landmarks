// Antonio Vivaldistraat 50–66 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Antonio Vivaldistraat 50–66",
  origin: [120828.34, 483214.42],
  degrees: -0.23,
  nap: -0.8,
  geoid: 43.04,
  samples: [[37.79, 29.48], [-40.21, 29.17], [-39.48, -26.83], [10.54, -31.63]],
  ids: ["0363100012064828"],
  references: [],
  parts: [
    {"name": "Laag binnenterrein", "top": 4.8, "rings": [[[-39.4, 29.25], [35.24, 29.3], [35.24, 27.36], [37.93, 27.35], [37.88, -30.6], [-24.08, -30.39], [-24.09, -23.09], [-39.51, -23.2]]]},
    {"name": "Winkel- en kantoorvleugels", "top": 15.3, "rings": [[[-24.09, -23.09], [-39.51, -23.2], [-39.4, 29.25], [35.0, 29.3], [35.0, 14.0], [-23.0, 14.0], [-23.0, -25.0], [-24.09, -25.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 17.8, "rings": [[[-25.0, 16.0], [-25.0, 24.0], [-16.0, 24.0], [-16.0, 16.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 16.8, "rings": [[[-36.0, -3.0], [-36.0, 7.0], [-30.0, 7.0], [-30.0, -3.0]]], "blind": true},
  ],
  facade: {"bay": 4.9, "pitch": 3.83, "sill": 0.65, "rhythm": 2, "start": 0},
  slug: "antonio-vivaldistraat-50-66-amsterdam",
  description: "Antonio Vivaldistraat 50–66 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — laag binnenterrein, winkel- en kantoorvleugels, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
