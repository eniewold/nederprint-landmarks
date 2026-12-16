// Peter van Anrooystraat 7 (westvleugel) · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Peter van Anrooystraat 7 (westvleugel)",
  origin: [119522.01, 483945.28],
  degrees: 3.11,
  nap: 0.57,
  geoid: 43.035,
  samples: [[59.4, 1.25], [-31.67, 11.71], [-31.76, -8.32], [59.91, -7.79]],
  ids: ["0363100012189438"],
  references: [],
  parts: [
    {"name": "Onderbouw", "top": 1.43, "rings": [[[4.33, 5.56], [4.34, 1.41], [8.26, 1.41], [8.27, -2.69], [59.31, -2.71], [59.32, -7.41], [-31.77, -7.43], [-31.77, -1.34], [-28.34, -1.33], [-28.24, 4.85], [-31.77, 4.83], [-31.77, 10.99], [8.24, 10.98], [8.25, 5.56]]]},
    {"name": "Westelijke kop", "top": 12.43, "rings": [[[-22.0, -4.0], [-22.0, 9.0], [4.0, 9.0], [4.0, -4.0]]], "rim": true},
  ],
  facade: {"bay": 3.5, "pitch": 4, "sill": 0.7, "rhythm": 0, "start": 0},
  slug: "peter-van-anrooystraat-7-westvleugel-amsterdam",
  description: "Peter van Anrooystraat 7 (westvleugel) op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — onderbouw, westelijke kop. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
