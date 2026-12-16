// Waterleidingterrein, noordelijk bijgebouw · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Waterleidingterrein, noordelijk bijgebouw",
  origin: [118820.33, 483136.19],
  degrees: -0.19,
  nap: 0.46,
  geoid: 43.048,
  samples: [[11.88, 11.6], [-13.12, 11.02], [-12.04, -11.98], [11.96, -12.4]],
  ids: ["0363100012216975"],
  references: [],
  parts: [
    {"name": "Waterleidinggebouw", "top": 3.69, "rings": [[[-11.45, 3.45], [-11.45, 11.03], [11.49, 11.03], [11.49, -11.92], [7.79, -11.92], [7.79, -11.44], [-8.41, -11.44], [-8.4, -6.03], [-13.06, -5.99], [-13.09, 3.46]]]},
    {"name": "Hoge machinehal", "top": 8.54, "rings": [[[-6.0, -11.44], [-6.0, -4.0], [6.0, -4.0], [6.0, -11.44]]], "rim": true},
  ],
  facade: {"bay": 4.2, "pitch": 3.8, "sill": 0.74, "rhythm": 0, "start": 0},
  slug: "waterleidingterrein-noordelijk-bijgebouw-amsterdam",
  description: "Waterleidingterrein, noordelijk bijgebouw in Amsterdam. Het model omvat waterleidinggebouw, hoge machinehal. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
