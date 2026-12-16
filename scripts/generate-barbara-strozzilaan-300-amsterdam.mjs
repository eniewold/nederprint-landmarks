// Barbara Strozzilaan 300 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Barbara Strozzilaan 300",
  origin: [120886.83, 483223.12],
  degrees: -0.27,
  nap: -0.94,
  geoid: 43.04,
  samples: [[20.32, 20.23], [-20.68, 20.53], [-20.15, 14.54], [20.02, -20.28]],
  ids: ["0363100012081437"],
  references: [],
  parts: [
    {"name": "Lage voet", "top": 5.94, "rings": [[[19.55, 20.43], [19.53, -19.69], [-20.54, -19.66], [-20.55, 8.13], [-17.11, 8.16], [-17.1, 20.4]]]},
    {"name": "Oost- en noordvleugel", "top": 7.94, "rings": [[[-17.11, 8.0], [-17.1, 20.4], [19.55, 20.43], [19.53, -19.69], [7.0, -19.68], [7.0, 8.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 9.54, "rings": [[[13.0, 12.0], [13.0, 15.0], [17.0, 15.0], [17.0, 12.0]]], "blind": true},
  ],
  facade: {"bay": 6, "pitch": 3.9, "sill": 0.85, "rhythm": 0, "start": 0},
  slug: "barbara-strozzilaan-300-amsterdam",
  description: "Barbara Strozzilaan 300 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — lage voet, oost- en noordvleugel, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
