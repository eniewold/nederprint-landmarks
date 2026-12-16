// Barbara Strozzilaan 101–125 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Barbara Strozzilaan 101–125",
  origin: [120759.55, 483283.75],
  degrees: -0.3,
  nap: -0.46,
  geoid: 43.04,
  samples: [[20.62, 16.11], [-14.39, 16.42], [-14.68, -22.08], [17.26, -11.91]],
  ids: ["0363100012091819"],
  references: [],
  parts: [
    {"name": "Entree", "top": 8.46, "rings": [[[-14.46, 15.26], [-10.91, 15.29], [-10.92, 16.21], [-0.3, 16.22], [-0.28, 13.46], [19.5, 13.49], [19.5, 8.09], [20.5, 8.07], [20.43, -0.71], [16.61, -0.71], [16.63, -8.04], [9.84, -8.02], [9.33, -8.78], [8.53, -8.98], [7.79, -8.65], [7.44, -8.02], [4.9, -8.02], [4.9, -6.1], [-0.26, -6.1], [-0.3, -20.49], [-5.69, -20.5], [-5.67, -21.46], [-14.44, -21.44]]]},
    {"name": "Oostvleugel", "top": 28.46, "rings": [[[-1.0, 13.46], [19.5, 13.49], [19.5, 8.09], [20.5, 8.07], [20.43, -0.71], [16.61, -0.71], [16.61, -1.0], [-1.0, -1.0]]], "rim": true},
    {"name": "Westtoren", "top": 46.46, "rings": [[[-0.26, -6.1], [-0.3, -20.49], [-5.69, -20.5], [-5.67, -21.46], [-14.44, -21.44], [-14.46, 15.26], [-10.91, 15.29], [-10.92, 16.21], [-0.3, 16.22], [-0.28, 13.46], [0.0, 13.46], [0.0, -6.1]]], "rim": true},
    {"name": "Liftkern", "top": 50.46, "rings": [[[-8.0, -5.0], [-8.0, 8.0], [5.0, 8.0], [5.0, -5.0]]], "rim": true},
  ],
  facade: {"bay": 3.45, "pitch": 3.83, "sill": 0.77, "rhythm": 4, "start": 0},
  slug: "barbara-strozzilaan-101-125-amsterdam",
  description: "Barbara Strozzilaan 101–125 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — entree, oostvleugel, westtoren, liftkern. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
