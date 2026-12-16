// Jachthavenweg 121–123 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Jachthavenweg 121–123",
  origin: [118725.68, 483146.68],
  degrees: 5.12,
  nap: 0.63,
  geoid: 43.048,
  samples: [[21.59, 60.89], [-21.85, 46.71], [-13.33, -65.5], [13.19, -60.85]],
  ids: ["0363100012121144"],
  references: [],
  parts: [
    {"name": "Lage voet", "top": 4.37, "rings": [[[1.78, 56.88], [2.17, 56.84], [2.28, 58.08], [16.56, 56.75], [16.43, 55.5], [16.82, 55.47], [16.67, 53.87], [19.46, 53.62], [18.11, 38.63], [19.66, 38.48], [10.6, -57.85], [6.23, -57.42], [5.01, -70.32], [-9.63, -64.58], [-8.37, -51.18], [-11.74, -50.83], [-22.4, 42.68], [-8.25, 44.67], [-8.02, 45.53], [-7.25, 45.99], [-6.37, 45.77], [-5.89, 45.0], [0.75, 45.93]]]},
    {"name": "Westblok", "top": 15.37, "rings": [[[-8.25, 44.67], [-8.16, 45.0], [18.68, 45.0], [18.11, 38.63], [19.0, 38.55], [19.0, 31.45], [13.69, -25.0], [-14.68, -25.0], [-22.4, 42.68]]], "rim": true},
    {"name": "Zuidstaart", "top": 10.37, "rings": [[[10.6, -57.85], [6.23, -57.42], [5.51, -65.0], [-8.0, -65.0], [-8.0, -22.0], [11.0, -22.0], [11.0, -53.55]]], "rim": true},
    {"name": "Langsblok", "top": 32.37, "rings": [[[-5.0, -11.0], [1.79, 56.88], [2.17, 56.84], [2.28, 58.08], [16.56, 56.75], [16.43, 55.5], [16.78, 55.47], [11.0, -12.0]]], "rim": true},
    {"name": "Dwarsverbinding", "top": 30.37, "rings": [[[-9.0, 29.0], [-9.0, 35.0], [8.0, 35.0], [8.0, 29.0]]]},
    {"name": "Installatieopbouw", "top": 33.87, "rings": [[[4.0, 42.0], [4.0, 53.0], [12.0, 53.0], [12.0, 42.0]]], "blind": true},
  ],
  facade: {"bay": 5.1, "pitch": 3.6, "sill": 0.64, "rhythm": 2, "start": 0},
  slug: "jachthavenweg-121-123-amsterdam",
  description: "Jachthavenweg 121–123 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — lage voet, westblok, zuidstaart, langsblok, dwarsverbinding, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
