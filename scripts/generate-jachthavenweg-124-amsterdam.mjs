// Jachthavenweg 124 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Jachthavenweg 124",
  origin: [118622.29, 483176.91],
  degrees: 11.6,
  nap: -0.23,
  geoid: 43.048,
  samples: [[16.57, 13.79], [-29.96, -16.47], [-26.92, -16.58], [14.5, -8.75]],
  ids: ["0363100012145734"],
  references: [],
  parts: [
    {"name": "Parkeerdek", "top": 2.23, "rings": [[[-15.97, 4.61], [-19.14, 14.09], [-0.49, 14.08], [-0.5, 12.29], [17.45, 12.28], [32.23, 10.36], [32.23, -0.27], [20.66, 1.23], [19.38, -3.6], [10.23, -1.15], [11.22, -12.57], [-28.23, -16.0], [-29.22, -4.64], [-15.47, -3.38], [-13.54, 4.58]]]},
    {"name": "Havenvleugel", "top": 11.73, "rings": [[[-15.97, 4.61], [-19.01, 14.09], [-0.49, 14.08], [-0.5, 12.29], [17.45, 12.28], [32.23, 10.36], [32.23, -0.27], [20.66, 1.23], [20.15, -0.71], [11.53, -1.5], [10.23, -1.15], [10.27, -1.61], [-15.61, -3.96], [-13.54, 4.58]]], "rim": true},
    {"name": "Dakterras", "top": 14.23, "rings": [[[-14.0, 4.59], [-14.0, 13.0], [-0.5, 13.0], [-0.5, 12.29], [6.0, 12.29], [6.0, 3.0], [-13.93, 3.0], [-13.54, 4.58]]], "rim": true},
  ],
  facade: {"bay": 4.4, "pitch": 3.55, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "jachthavenweg-124-amsterdam",
  description: "Jachthavenweg 124 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — parkeerdek, havenvleugel, dakterras. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
