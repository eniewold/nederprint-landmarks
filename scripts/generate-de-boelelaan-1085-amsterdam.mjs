// De Boelelaan 1085 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "De Boelelaan 1085",
  origin: [119312.48, 482893.76],
  degrees: -0.24,
  nap: -0.59,
  geoid: 43.049,
  samples: [[15.55, 53.56], [-7.46, 53.96], [-32.57, -37.65], [15.43, -37.45]],
  ids: ["0363100012065346"],
  references: [],
  parts: [
    {"name": "Westentree", "top": 4.59, "rings": [[[-32.73, -36.93], [-32.73, -21.78], [-6.99, -21.78], [-6.99, -23.23], [-3.84, -23.23], [-3.84, -4.0], [-2.27, -4.0], [-2.27, 0.38], [-3.84, 0.38], [-3.83, 53.78], [11.7, 53.78], [11.73, 21.91], [10.16, 21.91], [10.16, 18.73], [18.23, 18.73], [18.23, -5.91], [11.73, -5.91], [11.73, -37.27], [-3.84, -37.27], [-3.84, -35.68], [-6.99, -35.68], [-6.99, -36.93]]]},
    {"name": "Onderwijsvleugel", "top": 28.59, "rings": [[[-3.84, -37.27], [-3.84, -4.0], [-2.27, -4.0], [-2.27, 0.38], [-3.84, 0.38], [-3.83, 53.78], [11.7, 53.78], [11.73, 21.91], [10.16, 21.91], [10.16, 18.73], [12.0, 18.73], [11.73, -37.27]]], "rim": true},
    {"name": "Dwarsvleugel", "top": 32.59, "rings": [[[18.23, -5.91], [11.73, -5.91], [11.73, -7.0], [-3.84, -7.0], [-3.84, -4.0], [-2.27, -4.0], [-2.27, 0.38], [-3.84, 0.38], [-3.83, 18.0], [18.23, 18.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 34.59, "rings": [[[1.0, 1.0], [1.0, 13.0], [9.0, 13.0], [9.0, 1.0]]], "blind": true},
  ],
  facade: {"bay": 5.85, "pitch": 4, "sill": 0.86, "rhythm": 0, "start": 0},
  slug: "de-boelelaan-1085-amsterdam",
  description: "De Boelelaan 1085 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — westentree, onderwijsvleugel, dwarsvleugel, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
