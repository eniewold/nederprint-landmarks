// Van der Boechorststraat 13 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Van der Boechorststraat 13",
  origin: [119226.93, 482867.32],
  degrees: -0.21,
  nap: -0.56,
  geoid: 43.05,
  samples: [[22.28, 11.51], [-22.72, 11.35], [-22.14, -10.65], [22.36, -10.49]],
  ids: ["0363100012099566"],
  references: [],
  parts: [
    {"name": "Lage onderwijsvleugels", "top": 3.86, "rings": [[[22.2, 7.95], [22.21, -8.41], [5.75, -8.42], [5.76, -10.49], [-5.75, -10.48], [-5.74, -8.42], [-22.2, -8.41], [-22.19, 7.97], [-5.74, 7.96], [-5.74, 11.48], [5.77, 11.49], [5.77, 7.95]]]},
    {"name": "Centrale hal", "top": 6.96, "rings": [[[-6.0, -8.42], [-6.0, 7.96], [-5.74, 7.96], [-5.74, 11.48], [5.77, 11.49], [5.77, 7.95], [6.0, 7.95], [6.0, -8.42], [5.75, -8.42], [5.76, -10.49], [-5.75, -10.48], [-5.74, -8.42]]], "rim": true},
    {"name": "Dwarslicht", "top": 6.16, "rings": [[[-12.0, 0.0], [-12.0, 3.0], [12.0, 3.0], [12.0, 0.0]]], "blind": true},
  ],
  facade: {"bay": 3.4, "pitch": 3.55, "sill": 0.61, "rhythm": 0, "start": 0},
  slug: "van-der-boechorststraat-13-amsterdam",
  description: "Van der Boechorststraat 13 in Amsterdam. Het model omvat lage onderwijsvleugels, centrale hal, dwarslicht. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
