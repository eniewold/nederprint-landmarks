// Beethovenstraat 498–530 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Beethovenstraat 498–530",
  origin: [120261.14, 483208.03],
  degrees: 7.22,
  nap: -0.6,
  geoid: 43.042,
  samples: [[7.86, 21.4], [-12.78, 25.53], [-12.23, -17.88], [19.64, -20.91]],
  ids: ["0363100012242866"],
  references: [],
  parts: [
    {"name": "Wigvormige gevel", "top": 30.6, "rings": [[[-10.89, 25.33], [2.91, 23.56], [18.78, -20.83], [-12.64, -16.8]]], "rim": true},
    {"name": "Dakpaviljoen", "top": 34.6, "rings": [[[-5.0, 12.0], [-2.0, 12.0], [5.0, -9.0], [-6.0, -9.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 35.6, "rings": [[[-4.0, -7.0], [-4.0, -3.0], [0.0, -3.0], [0.0, -7.0]]], "blind": true},
  ],
  facade: {"bay": 3.2, "pitch": 3.75, "sill": 0.52, "rhythm": 3, "start": 0},
  slug: "beethovenstraat-498530-amsterdam",
  description: "Beethovenstraat 498–530 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — wigvormige gevel, dakpaviljoen, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
