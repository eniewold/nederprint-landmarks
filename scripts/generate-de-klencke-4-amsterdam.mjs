// De Klencke 4 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "De Klencke 4",
  origin: [120883.96, 483003.84],
  degrees: -0.18,
  nap: -1.66,
  geoid: 43.043,
  samples: [[31.7, 27.51], [-28.3, 27.32], [-13.68, -9.13], [32.31, -5.49]],
  ids: ["0363100012077825"],
  references: [],
  parts: [
    {"name": "Binnenhof met vier vleugels", "top": 10.06, "rings": [[[28.54, 25.01], [28.53, -3.47], [31.47, -6.29], [31.47, -9.08], [28.53, -9.1], [28.53, -10.49], [32.44, -14.39], [28.53, -18.3], [28.51, -25.24], [-29.06, -25.22], [-29.1, 25.2], [-22.17, 25.19], [-21.88, 26.42], [-19.15, 26.4], [-17.34, 28.24], [-14.35, 25.24]], [[14.13, -10.83], [14.14, 10.83], [-14.69, 10.84], [-14.67, -10.82]]], "rim": true},
    {"name": "Hoekopbouwen", "top": 12.66, "rings": [[[14.0, -15.0], [14.13, -6.0], [29.0, -6.0], [29.0, -9.1], [28.53, -9.1], [28.53, -10.49], [29.0, -10.96], [29.0, -15.0]], [[-15.0, 25.89], [-15.0, 18.0], [-23.0, 18.0], [-23.0, 25.19], [-22.17, 25.19], [-21.88, 26.42], [-19.15, 26.4], [-17.57, 28.0], [-17.1, 28.0]]]},
    {"name": "Installatieopbouw", "top": 12.66, "rings": [[[-2.0, -19.0], [-2.0, -15.0], [7.0, -15.0], [7.0, -19.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 12.66, "rings": [[[-2.0, 15.0], [-2.0, 18.0], [7.0, 18.0], [7.0, 15.0]]], "blind": true},
  ],
  facade: {"bay": 4.58, "pitch": 3.32, "sill": 0.74, "rhythm": 2, "start": 0},
  slug: "de-klencke-4-amsterdam",
  description: "De Klencke 4 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — binnenhof met vier vleugels, hoekopbouwen, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
