// Beethovenstraat 200 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Beethovenstraat 200",
  origin: [120134.95, 483846.23],
  degrees: 3.1,
  nap: 0.65,
  geoid: 43.034,
  samples: [[46.64, 23.53], [-33.88, 25.39], [-34.27, -28.17], [28.32, -28.05]],
  ids: ["0363100012092384"],
  references: [],
  parts: [
    {"name": "Plint", "top": 13.35, "rings": [[[46.11, 22.79], [46.12, 7.81], [25.34, 7.77], [25.34, 4.43], [29.69, 4.43], [29.68, -7.76], [27.18, -7.76], [26.95, -9.14], [25.37, -10.2], [25.31, -26.13], [-34.02, -26.14], [-34.01, 22.82], [-15.64, 22.8], [-15.64, 23.28], [3.07, 23.29], [3.07, 22.78]]], "rim": true},
    {"name": "Hoofdvolume", "top": 17.35, "rings": [[[46.11, 22.79], [46.12, 7.81], [25.34, 7.77], [25.34, 4.43], [29.69, 4.43], [29.68, -7.76], [27.18, -7.76], [26.98, -9.0], [19.0, -9.0], [19.0, -26.13], [-34.02, -26.14], [-34.01, 22.82], [-15.64, 22.8], [-15.64, 23.28], [3.07, 23.29], [3.07, 22.78]]], "rim": true},
    {"name": "Lichtstraat", "top": 18.45, "rings": [[[-22.0, 0.0], [-22.0, 7.0], [17.0, 7.0], [17.0, 0.0]]], "blind": true},
  ],
  facade: {"bay": 6.6, "pitch": 3.46, "sill": 0.65, "rhythm": 2, "start": 0},
  slug: "beethovenstraat-200-amsterdam",
  description: "Beethovenstraat 200 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — plint, hoofdvolume, lichtstraat. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
