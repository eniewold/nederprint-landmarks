// De Boelelaan 1111 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Nieuwe Universiteitsgebouw VU",
  origin: [119341.72, 483092.94],
  degrees: -5.75,
  nap: -0.98,
  geoid: 43.047,
  samples: [[32.91, 37.8], [-28.24, 36.16], [-28.58, -40.26], [27.84, -36.59]],
  ids: ["0363100012243287"],
  references: ["https://zuidas.nl/construction-project/nieuw-universiteitsgebouw-vu/"],
  parts: [
    {"name": "Zuidblok", "top": 33.98, "rings": [[[24.04, -35.48], [18.97, -36.28], [9.05, -33.29], [7.55, -33.44], [7.49, -32.85], [6.62, -33.18], [5.71, -33.02], [5.77, -33.62], [0.51, -34.16], [0.9, -38.01], [-24.83, -40.57], [-29.23, 5.01], [-28.27, 5.14], [-28.89, 11.09], [-29.65, 10.99], [-31.68, 31.89], [-15.01, 33.48], [-14.48, 28.54], [-4.28, 29.55], [-4.44, 31.7], [4.39, 35.45], [32.23, 38.16]]], "rim": true},
    {"name": "Noordblok", "top": 51.98, "rings": [[[-29.23, 5.01], [-28.27, 5.14], [-28.89, 11.09], [-29.65, 10.99], [-31.68, 31.89], [-15.01, 33.48], [-14.48, 28.54], [-4.28, 29.55], [-4.44, 31.7], [4.39, 35.45], [32.23, 38.16], [30.97, 26.85], [27.0, 7.0], [-28.98, 2.41]]], "rim": true},
    {"name": "Installatieopbouw", "top": 53.53, "rings": [[[-19.0, 10.0], [-19.0, 23.0], [19.0, 23.0], [19.0, 10.0]]], "blind": true},
    {"name": "Daklicht", "top": 35.78, "rings": [[[-15.0, -27.0], [-15.0, -16.0], [14.0, -16.0], [14.0, -27.0]]], "blind": true},
  ],
  facade: {"bay": 4.05, "pitch": 4.2, "sill": 0.56, "rhythm": 4, "start": 0},
  slug: "nieuwe-universiteitsgebouw-vu-amsterdam",
  description: "Nieuwe Universiteitsgebouw VU op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — zuidblok, noordblok, installatieopbouw, daklicht. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
