// Tommaso Albinonistraat 2 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Eurocenter West",
  origin: [120939.24, 483141.77],
  degrees: -0.24,
  nap: -0.7,
  geoid: 43.041,
  samples: [[4.9, 27.0], [-15.1, 26.92], [-14.42, -17.58], [25.58, -16.41]],
  ids: ["0363100012144348"],
  references: [],
  parts: [
    {"name": "Dwarsvleugel", "top": 42.7, "rings": [[[-14.6, -16.85], [-14.61, 5.39], [-13.98, 5.39], [-13.99, 26.89], [1.26, 26.9], [1.24, -2.16], [24.59, -2.17], [24.62, -16.86]]], "rim": true},
    {"name": "Hoge vleugel", "top": 54.7, "rings": [[[-14.6, -16.85], [-14.61, 5.39], [-13.98, 5.39], [-13.99, 26.89], [-8.0, 26.89], [-8.0, -16.85]]], "rim": true},
    {"name": "Kopgebouw", "top": 51.7, "rings": [[[-10.0, -16.85], [-10.0, 26.89], [1.0, 26.9], [1.0, -16.86]]], "rim": true},
  ],
  facade: {"bay": 3.68, "pitch": 3.38, "sill": 0.69, "rhythm": 3, "start": 0},
  slug: "eurocenter-west-amsterdam",
  description: "Eurocenter West op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — dwarsvleugel, hoge vleugel, kopgebouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
