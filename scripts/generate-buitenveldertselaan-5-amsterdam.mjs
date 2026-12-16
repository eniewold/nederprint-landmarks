// Buitenveldertselaan 5 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Buitenveldertselaan 5",
  origin: [119709.34, 483034.56],
  degrees: -0.28,
  nap: 0.49,
  geoid: 43.046,
  samples: [[8.58, 66.73], [-12.92, 66.63], [-13.34, -51.88], [25.56, -29.69]],
  ids: ["0363100012072873"],
  references: [],
  parts: [
    {"name": "Entreeplein", "top": 2.51, "rings": [[[-10.82, 64.65], [-10.82, 67.61], [4.67, 67.61], [4.68, -30.8], [26.63, -30.79], [26.63, -50.26], [16.57, -50.26], [16.57, -50.91], [4.68, -50.89], [4.68, -52.62], [-10.83, -52.59], [-10.83, 20.73], [-12.83, 20.73], [-12.82, 64.65]]]},
    {"name": "Langsblok", "top": 20.51, "rings": [[[4.68, -50.89], [4.68, -52.62], [-10.83, -52.59], [-10.83, 20.73], [-12.83, 20.73], [-12.82, 64.65], [-10.82, 64.65], [-10.82, 67.61], [4.67, 67.61], [4.68, -30.8], [5.0, -30.8], [5.0, -50.89]]], "rim": true},
    {"name": "Ovale kern", "top": 26.51, "rings": [[[3.47, 5.19], [2.49, -0.0], [1.67, -2.18], [0.67, -3.97], [-0.47, -5.3], [-1.71, -6.12], [-3.0, -6.4], [-4.29, -6.12], [-5.53, -5.3], [-6.67, -3.97], [-7.67, -2.18], [-9.1, 2.49], [-9.47, 5.19], [-9.47, 10.81], [-9.1, 13.51], [-7.67, 18.18], [-6.67, 19.97], [-5.53, 21.3], [-4.29, 22.12], [-3.0, 22.4], [-1.71, 22.12], [-0.47, 21.3], [0.67, 19.97], [1.67, 18.18], [3.1, 13.51], [3.6, 8.0]]]},
    {"name": "Installatieopbouw", "top": 27.81, "rings": [[[-6.0, 6.0], [-6.0, 11.0], [0.0, 11.0], [0.0, 6.0]]], "blind": true},
  ],
  facade: {"bay": 5.4, "pitch": 3.43, "sill": 0.67, "rhythm": 2, "start": 0},
  slug: "buitenveldertselaan-5-amsterdam",
  description: "Buitenveldertselaan 5 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — entreeplein, langsblok, ovale kern, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
