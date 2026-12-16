// Jachthavenweg 130 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Jachthavenweg 130",
  origin: [118639.05, 483119.62],
  degrees: -26.32,
  nap: 0.23,
  geoid: 43.049,
  samples: [[20.08, 12.87], [-9.41, 20.59], [-4.3, 12.52], [27.84, -2.82]],
  ids: ["0363100012061527"],
  references: [],
  parts: [
    {"name": "Parkeerdek", "top": 1.77, "rings": [[[-22.66, 8.56], [-20.02, 8.12], [-13.58, 15.77], [-6.73, 17.27], [-5.48, 11.32], [-1.48, 10.65], [16.9, 10.62], [17.93, -1.1], [24.92, -0.54], [25.89, -11.9], [-2.62, -14.38], [-9.51, -13.13], [-7.52, -1.89], [-9.06, -1.62], [-9.43, -3.96], [-29.42, -0.43], [-30.7, 0.71], [-30.79, 1.66], [-30.27, 2.63]]]},
    {"name": "Kadegevel", "top": 10.77, "rings": [[[-29.42, -0.43], [-30.7, 0.71], [-30.79, 1.66], [-30.27, 2.63], [-22.66, 8.56], [-20.02, 8.12], [-13.58, 15.77], [-6.73, 17.27], [-5.48, 11.32], [-1.48, 10.65], [16.9, 10.62], [17.93, -1.1], [24.92, -0.54], [25.04, -2.0], [-7.54, -2.0], [-9.06, -1.62], [-9.12, -2.0], [-20.55, -2.0]]], "rim": true},
    {"name": "Hoekverdieping", "top": 13.77, "rings": [[[-6.99, -1.98], [-26.0, 1.0], [-14.0, 9.0], [-3.0, 9.0]]]},
  ],
  facade: {"bay": 4.4, "pitch": 3.55, "sill": 0.63, "rhythm": 0, "start": 0},
  slug: "jachthavenweg-130-amsterdam",
  description: "Jachthavenweg 130 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — parkeerdek, kadegevel, hoekverdieping. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
