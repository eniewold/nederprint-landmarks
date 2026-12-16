// Prinses Irenestraat 59 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "PI59",
  origin: [119740.09, 483822.95],
  degrees: 3.13,
  nap: 0.53,
  geoid: 43.035,
  samples: [[52.94, 21.94], [-55.37, 19.35], [-54.94, -18.73], [51.2, -19.02]],
  ids: ["0363100012084650"],
  references: ["https://zuidas.nl/construction-project/pi59/"],
  parts: [
    {"name": "Plint", "top": 1.47, "rings": [[[-55.2, 15.76], [-35.15, 15.78], [-35.14, 12.34], [-22.25, 12.21], [-22.25, 19.45], [-14.62, 19.45], [-13.33, 20.48], [-11.71, 20.7], [-9.62, 19.46], [8.86, 19.47], [8.87, 13.99], [32.74, 14.0], [32.74, 21.32], [52.67, 21.32], [52.67, -9.71], [47.25, -9.72], [47.25, -18.86], [5.2, -18.86], [5.2, -13.37], [-7.71, -13.37], [-7.72, -18.88], [-38.73, -18.91], [-38.74, -15.21], [-55.2, -15.22]]]},
    {"name": "Drie vleugels", "top": 15.47, "rings": [[[-55.2, 15.76], [-35.15, 15.78], [-35.14, 12.34], [-22.25, 12.21], [-22.25, 19.45], [-14.62, 19.45], [-13.33, 20.48], [-11.71, 20.7], [-9.62, 19.46], [8.86, 19.47], [8.87, 13.99], [32.74, 14.0], [32.74, 21.32], [52.67, 21.32], [52.67, -9.71], [50.0, -9.72], [50.0, -2.0], [18.0, -2.0], [18.0, -18.86], [5.2, -18.86], [5.2, -13.37], [-7.0, -13.37], [-7.0, -9.0], [-38.0, -9.0], [-38.0, -15.21], [-55.2, -15.22]]], "rim": true},
    {"name": "Dakpaviljoen", "top": 18.47, "rings": [[[-17.0, -4.0], [-17.0, 11.0], [14.0, 11.0], [14.0, -4.0]]]},
  ],
  facade: {"bay": 3.62, "pitch": 3.86, "sill": 0.52, "rhythm": 3, "start": 0},
  slug: "pi59-amsterdam",
  description: "PI59 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — plint, drie vleugels, dakpaviljoen. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
