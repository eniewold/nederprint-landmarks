// IJsbaanpad 4–6 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "IJsbaanpad 4–6",
  origin: [118800.86, 483871.88],
  degrees: -6.92,
  nap: 1.23,
  geoid: 43.038,
  samples: [[14.51, 24.8], [-7.59, 20.1], [-18.58, -18.0], [13.61, -17.62]],
  ids: ["0363100012146758"],
  references: [],
  parts: [
    {"name": "Hoekvleugels", "top": 10.77, "rings": [[[10.38, -15.52], [-5.8, -15.3], [-5.84, -18.1], [-17.19, -17.96], [-17.06, -7.62], [-18.32, -7.6], [-18.24, -2.02], [-17.94, -1.1], [-17.14, -0.54], [-16.15, -0.56], [-14.49, -1.95], [0.38, -2.34], [0.45, 2.49], [-2.38, 2.53], [-2.09, 17.41], [-3.12, 17.73], [-3.68, 18.47], [-3.68, 19.55], [-3.12, 20.3], [2.55, 22.24], [2.93, 21.1], [13.76, 24.26], [13.61, 13.12], [10.79, 13.15]]], "rim": true},
    {"name": "Dakpaviljoen", "top": 14.57, "rings": [[[0.38, -2.34], [0.45, 3.0], [7.0, 3.0], [7.0, -10.0], [-1.0, -10.0], [-1.0, -2.3]]], "rim": true},
  ],
  facade: {"bay": 3.2, "pitch": 3.8, "sill": 0.74, "rhythm": 2, "start": 0},
  slug: "ijsbaanpad-46-amsterdam",
  description: "IJsbaanpad 4–6 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — hoekvleugels, dakpaviljoen. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
