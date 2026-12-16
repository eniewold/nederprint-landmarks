// Jachthavenweg 118 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Jachthavenweg 118",
  origin: [118609.99, 483238.22],
  degrees: -0.79,
  nap: 0.14,
  geoid: 43.047,
  samples: [[32.07, 13.97], [12.57, 13.7], [12.48, -15.8], [29.31, -3.57]],
  ids: ["0363100012157435"],
  references: [],
  parts: [
    {"name": "Parkeerdek", "top": 1.86, "rings": [[[-18.11, 5.08], [-24.44, 12.01], [-24.54, 13.65], [-23.39, 14.67], [-4.58, 13.91], [-4.72, 12.2], [5.97, 11.71], [11.26, 12.87], [11.56, 11.45], [30.37, 10.59], [32.44, 1.19], [11.71, -3.38], [14.13, -14.57], [10.92, -15.3], [-26.56, -13.59], [-26.02, -2.18], [-12.91, -2.78], [-15.71, 4.95]]]},
    {"name": "Waaiervleugel", "top": 10.86, "rings": [[[-17.52, 5.05], [-22.72, 14.64], [-4.58, 13.91], [-4.72, 12.2], [5.97, 11.71], [11.26, 12.87], [11.56, 11.45], [30.37, 10.59], [32.44, 1.19], [12.08, -3.3], [-12.73, -3.3], [-15.71, 4.95]]], "rim": true},
    {"name": "Terugliggende verdieping", "top": 14.86, "rings": [[[-12.73, -3.3], [-15.71, 4.95], [-16.56, 4.99], [-20.0, 13.0], [-4.66, 13.0], [-4.72, 12.2], [5.97, 11.71], [11.0, 12.81], [11.0, -3.3]]], "rim": true},
    {"name": "Installatieopbouw", "top": 15.96, "rings": [[[3.0, 3.0], [3.0, 7.0], [9.0, 7.0], [9.0, 3.0]]], "blind": true},
  ],
  facade: {"bay": 4.4, "pitch": 3.55, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "jachthavenweg-118-amsterdam",
  description: "Jachthavenweg 118 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — parkeerdek, waaiervleugel, terugliggende verdieping, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
