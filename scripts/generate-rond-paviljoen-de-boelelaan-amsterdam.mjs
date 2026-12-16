// De Boelelaan 1110–1114 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Rond paviljoen De Boelelaan",
  origin: [119062.03, 483191.82],
  degrees: 0.3,
  nap: 0.37,
  geoid: 43.046,
  samples: [[9.72, -0.12], [-9.25, 4.98], [-6.84, -10.53], [7.66, -10.61]],
  ids: ["0363100012125877"],
  references: [],
  parts: [
    {"name": "Ronde pui", "top": 3.28, "rings": [[[4.2, -6.12], [4.17, -9.58], [1.51, -10.41], [-0.58, -10.44], [-2.77, -9.9], [-5.97, -7.7], [-7.29, -5.77], [-7.26, -2.36], [-8.07, 0.41], [-7.42, 6.65], [-6.25, 6.64], [-4.66, 8.15], [-2.77, 9.19], [-0.09, 9.76], [3.5, 9.14], [6.53, 7.01], [8.37, 3.77], [8.72, 1.69], [8.53, -0.44], [7.0, -3.76]]]},
    {"name": "Ronde verdieping", "top": 6.63, "rings": [[[-6.35, 6.64], [-4.66, 8.15], [-3.13, 8.99], [-1.54, 9.45], [1.63, 9.44], [4.64, 8.21], [6.94, 5.93], [8.19, 2.96], [8.19, -0.26], [6.94, -3.23], [4.64, -5.51], [1.63, -6.74], [-1.63, -6.74], [-4.64, -5.51], [-6.94, -3.23], [-8.07, 0.41], [-7.62, 4.68]]], "rim": true},
    {"name": "Daklicht", "top": 8.03, "rings": [[[-2.43, 2.69], [-3.11, 1.67], [-4.31, 1.43], [-5.33, 2.11], [-5.57, 3.31], [-4.89, 4.33], [-3.69, 4.57], [-2.67, 3.89]]], "blind": true},
  ],
  facade: {"bay": 3.2, "pitch": 3.25, "sill": 0.54, "rhythm": 0, "start": 0},
  slug: "rond-paviljoen-de-boelelaan-amsterdam",
  description: "Rond paviljoen De Boelelaan in Amsterdam. Het model omvat ronde pui, ronde verdieping, daklicht. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
