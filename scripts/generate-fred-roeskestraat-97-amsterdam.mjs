// Fred. Roeskestraat 97 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Fred. Roeskestraat 97",
  origin: [119321.63, 483804.96],
  degrees: 4.97,
  nap: 0.45,
  geoid: 43.037,
  samples: [[46.23, 10.83], [-45.75, 9.29], [-52.61, -6.18], [46.51, -3.25]],
  ids: ["0363100012242993"],
  references: [],
  parts: [
    {"name": "Verbindingsgang", "top": 5.55, "rings": [[[46.78, -6.15], [22.96, -6.98], [23.01, -8.42], [19.39, -8.54], [19.34, -7.1], [-14.65, -8.26], [-14.6, -9.7], [-20.81, -9.91], [-20.86, -8.47], [-37.06, -9.02], [-37.01, -10.46], [-40.63, -10.58], [-40.68, -9.14], [-51.36, -9.51], [-49.35, -4.51], [-47.64, -4.52], [-41.65, 8.72], [-21.59, 5.58], [-23.26, -4.44], [-14.37, -4.39], [-17.31, 6.4], [-7.96, 9.61], [-1.66, -4.35], [6.36, -4.32], [8.11, 10.74], [42.68, 10.95], [40.02, 4.96], [46.37, 3.86], [42.79, -4.17], [44.72, -4.18]]]},
    {"name": "Westelijke waaier", "top": 8.55, "rings": [[[-47.86, -5.0], [-41.65, 8.72], [-21.59, 5.58], [-23.35, -5.0]]], "rim": true},
    {"name": "Middenwaaier", "top": 11.55, "rings": [[[-14.37, -4.39], [-17.31, 6.4], [-7.96, 9.61], [-1.66, -4.35], [1.0, -4.34], [1.0, -7.0], [-21.0, -7.0], [-21.0, -4.43]]], "rim": true},
    {"name": "Oostelijke waaier", "top": 9.55, "rings": [[[40.02, 4.96], [46.37, 3.86], [42.79, -4.17], [46.88, -4.19], [46.89, -5.04], [22.0, -6.0], [20.0, 9.0], [40.21, 5.39]]], "rim": true},
  ],
  facade: {"bay": 3.6, "pitch": 3.65, "sill": 0.85, "rhythm": 0, "start": 0},
  slug: "fred-roeskestraat-97-amsterdam",
  description: "Fred. Roeskestraat 97 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — verbindingsgang, westelijke waaier, middenwaaier, oostelijke waaier. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
