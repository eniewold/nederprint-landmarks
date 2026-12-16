// Verbindingsvleugel MF · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Verbindingsvleugel MF",
  origin: [119270.22, 482872.49],
  degrees: -0.28,
  nap: -0.68,
  geoid: 43.05,
  samples: [[9.45, 16.31], [-8.05, 17.22], [-8.89, -15.78], [8.11, -16.7]],
  ids: ["0363100012224845"],
  references: [],
  parts: [
    {"name": "Zuidelijke verbinding", "top": 16.68, "rings": [[[8.12, -15.91], [-8.12, -15.91], [-8.12, 16.39], [-6.46, 16.39], [-6.46, 15.77], [6.47, 15.77], [6.47, 16.39], [8.12, 16.39]]], "rim": true},
  ],
  facade: {"bay": 3.8, "pitch": 4.1, "sill": 0.74, "rhythm": 0, "start": 0},
  slug: "verbindingsvleugel-mf-amsterdam",
  description: "Verbindingsvleugel MF in Amsterdam. Het model omvat zuidelijke verbinding. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
