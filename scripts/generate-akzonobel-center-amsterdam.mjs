// Christian Neefestraat 2 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "AkzoNobel Center",
  origin: [120291.53, 483698.7],
  degrees: 8.31,
  nap: 1.02,
  geoid: 43.035,
  samples: [[48.48, -12.08], [-35.71, 16.89], [-44.27, -7.13], [47.05, -18.44]],
  ids: ["0363100012240149"],
  references: [],
  parts: [
    {"name": "Gebogen kantoorvleugels", "top": 41.48, "rings": [[[-25.21, 17.01], [-10.21, 24.64], [-8.87, 24.91], [-8.05, 24.76], [-6.74, 24.05], [-1.3, 18.17], [2.41, 10.3], [6.21, 8.94], [15.59, -1.02], [39.13, -3.12], [40.86, -3.82], [41.88, -5.15], [46.39, -16.05], [46.34, -17.38], [45.78, -18.03], [44.65, -18.4], [28.55, -16.96], [27.88, -17.53], [27.07, -17.67], [18.89, -16.93], [18.21, -16.63], [17.7, -15.98], [-9.82, -13.44], [-11.0, -12.83], [-14.75, -7.93], [-17.6, 0.09], [-18.61, 0.82], [-20.69, 1.05], [-21.87, 2.12], [-39.15, -5.79], [-40.0, -5.94], [-40.87, -5.65], [-41.58, -4.54], [-41.6, -3.45], [-34.77, 11.5], [-33.3, 12.87], [-33.04, 13.71], [-32.43, 14.25], [-26.69, 17.18], [-25.9, 17.27]]], "rim": true},
    {"name": "Langgerekte dakkern", "top": 44.98, "rings": [[[41.0, -10.0], [43.0, -16.0], [1.0, -12.0], [2.0, -6.0]]], "blind": true},
    {"name": "Westelijke dakkern", "top": 44.68, "rings": [[[-9.0, 23.0], [-6.0, 18.0], [-28.0, 7.0], [-31.0, 12.0]]], "blind": true},
  ],
  facade: {"bay": 3.72, "pitch": 3.78, "sill": 0.5, "rhythm": 4, "start": 0},
  slug: "akzonobel-center-amsterdam",
  description: "AkzoNobel Center op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — gebogen kantoorvleugels, langgerekte dakkern, westelijke dakkern. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
