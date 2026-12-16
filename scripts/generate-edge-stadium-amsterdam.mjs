// Fred. Roeskestraat 100 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "EDGE Stadium",
  origin: [118982.46, 483876.51],
  degrees: 3.16,
  nap: 0.72,
  geoid: 43.037,
  samples: [[30.43, 47.13], [0.59, 50.78], [-30.36, -47.16], [29.97, -51.99]],
  ids: ["0363100012125840"],
  references: ["https://zuidas.nl/blog/2022/10/19/nieuwe-atrium-van-edge-stadium-steelt-de-show/"],
  parts: [
    {"name": "Plint", "top": 3.28, "rings": [[[-30.6, 47.12], [29.65, 47.13], [29.62, -51.34], [14.73, -51.3], [14.75, -43.99], [10.54, -43.98], [10.53, -47.89], [-11.45, -47.85], [-11.44, -43.13], [-15.05, -43.12], [-15.05, -43.59], [-30.62, -43.55]]]},
    {"name": "Zijvleugels", "top": 20.28, "rings": [[[29.62, -51.34], [14.73, -51.3], [14.75, -43.99], [14.0, -43.99], [14.0, 35.0], [29.65, 35.0]], [[-30.62, -43.55], [-30.6, 44.0], [-16.0, 44.0], [-16.0, -43.59]]], "rim": true},
    {"name": "Glazen atrium", "top": 24.28, "rings": [[[-17.0, -33.0], [-17.0, 25.0], [17.0, 25.0], [17.0, -33.0]]], "rim": true},
    {"name": "Lichtstraat", "top": 25.28, "rings": [[[-13.0, -26.0], [-13.0, -24.0], [12.0, -24.0], [12.0, -26.0]]], "blind": true},
    {"name": "Lichtstraat", "top": 25.28, "rings": [[[-13.0, -18.0], [-13.0, -16.0], [12.0, -16.0], [12.0, -18.0]]], "blind": true},
    {"name": "Lichtstraat", "top": 25.28, "rings": [[[-13.0, -10.0], [-13.0, -8.0], [12.0, -8.0], [12.0, -10.0]]], "blind": true},
    {"name": "Lichtstraat", "top": 25.28, "rings": [[[-13.0, -2.0], [-13.0, 0.0], [12.0, 0.0], [12.0, -2.0]]], "blind": true},
    {"name": "Lichtstraat", "top": 25.28, "rings": [[[-13.0, 6.0], [-13.0, 8.0], [12.0, 8.0], [12.0, 6.0]]], "blind": true},
    {"name": "Lichtstraat", "top": 25.28, "rings": [[[-13.0, 14.0], [-13.0, 16.0], [12.0, 16.0], [12.0, 14.0]]], "blind": true},
    {"name": "Lichtstraat", "top": 25.28, "rings": [[[-13.0, 22.0], [-13.0, 24.0], [12.0, 24.0], [12.0, 22.0]]], "blind": true},
  ],
  facade: {"bay": 3.45, "pitch": 4, "sill": 0.46, "rhythm": 4, "start": 0},
  slug: "edge-stadium-amsterdam",
  description: "EDGE Stadium op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — plint, zijvleugels, glazen atrium, lichtstraat. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
