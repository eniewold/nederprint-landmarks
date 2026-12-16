// Barbara Strozzilaan 310 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Barbara Strozzilaan 310",
  origin: [120950.88, 483207.07],
  degrees: -0.65,
  nap: -0.71,
  geoid: 43.04,
  samples: [[25.66, 18.97], [-26.34, 18.38], [-25.87, -23.11], [25.63, -23.03]],
  ids: ["0363100012136439"],
  references: [],
  parts: [
    {"name": "Westelijke vleugel", "top": 16.71, "rings": [[[25.77, -22.09], [8.0, -22.22], [9.77, 2.22], [-10.36, 2.11], [-10.22, -22.33], [-25.8, -22.47], [-26.09, 17.66], [25.53, 17.96]]], "rim": true},
    {"name": "Haakse toren", "top": 34.71, "rings": [[[8.0, -22.22], [9.77, 2.22], [-8.0, 2.13], [-8.0, 17.76], [25.53, 17.96], [25.77, -22.09]]], "rim": true},
    {"name": "Installatieopbouw", "top": 38.71, "rings": [[[11.0, -4.0], [11.0, 12.0], [22.0, 12.0], [22.0, -4.0]]], "blind": true},
  ],
  facade: {"bay": 4.3, "pitch": 3.86, "sill": 0.65, "rhythm": 4, "start": 0},
  slug: "barbara-strozzilaan-310-amsterdam",
  description: "Barbara Strozzilaan 310 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — westelijke vleugel, haakse toren, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
