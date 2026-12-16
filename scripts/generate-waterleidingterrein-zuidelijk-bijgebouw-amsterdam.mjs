// Waterleidingterrein, zuidelijk bijgebouw · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Waterleidingterrein, zuidelijk bijgebouw",
  origin: [118818.42, 483112.93],
  degrees: -0.19,
  nap: 0.48,
  geoid: 43.048,
  samples: [[10.79, 10.86], [-10.21, 12.29], [-9.62, -14.21], [9.38, -14.65]],
  ids: ["0363100012216974"],
  references: [],
  parts: [
    {"name": "Waterleidinggebouw met ronde kop", "top": 7.52, "rings": [[[9.62, -11.2], [1.93, -11.2], [1.63, -13.5], [0.92, -14.18], [-0.04, -14.41], [-1.62, -13.53], [-1.93, -11.2], [-9.62, -11.2], [-9.62, 11.82], [9.62, 11.82]]], "rim": true},
    {"name": "Installatieopbouw", "top": 8.52, "rings": [[[1.0, 6.0], [1.0, 10.0], [5.0, 10.0], [5.0, 6.0]]], "blind": true},
  ],
  facade: {"bay": 3.75, "pitch": 3.7, "sill": 0.74, "rhythm": 0, "start": 0},
  slug: "waterleidingterrein-zuidelijk-bijgebouw-amsterdam",
  description: "Waterleidingterrein, zuidelijk bijgebouw in Amsterdam. Het model omvat waterleidinggebouw met ronde kop, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
