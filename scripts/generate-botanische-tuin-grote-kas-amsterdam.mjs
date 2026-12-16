// Botanische tuin, grote kas · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Botanische tuin, grote kas",
  origin: [119072.28, 482863.45],
  degrees: -0.33,
  nap: -0.81,
  geoid: 43.051,
  samples: [[17.42, 8.4], [-18.08, 8.2], [-17.98, -8.3], [18.51, -7.59]],
  ids: ["0363100012184555"],
  references: [],
  parts: [
    {"name": "Kasvoet", "top": 5.06, "rings": [[[17.49, 7.67], [17.49, -7.68], [-17.5, -7.67], [-17.5, 7.66]]]},
    {"name": "Glaskap", "top": 6.21, "rings": [[[-17.5, -7.67], [-17.5, -5.12], [17.49, -5.12], [17.49, -7.68]]], "plane": [0, 0.44950350817126544, 8.51], "blind": true},
    {"name": "Glaskap", "top": 6.21, "rings": [[[-17.5, -2.56], [17.49, -2.56], [17.49, -5.12], [-17.5, -5.12]]], "plane": [0, -0.44950350817126544, 3.91], "blind": true},
    {"name": "Glaskap", "top": 6.21, "rings": [[[-17.5, -0.01], [17.49, -0.01], [17.49, -2.56], [-17.5, -2.56]]], "plane": [0, 0.44950350817126544, 6.21], "blind": true},
    {"name": "Glaskap", "top": 6.21, "rings": [[[-17.5, 2.55], [17.49, 2.55], [17.49, -0.01], [-17.5, -0.01]]], "plane": [0, -0.44950350817126544, 6.21], "blind": true},
    {"name": "Glaskap", "top": 6.21, "rings": [[[-17.5, 5.11], [17.49, 5.11], [17.49, 2.55], [-17.5, 2.55]]], "plane": [0, 0.44950350817126544, 3.91], "blind": true},
    {"name": "Glaskap", "top": 6.21, "rings": [[[-17.5, 7.66], [17.49, 7.67], [17.49, 5.11], [-17.5, 5.11]]], "plane": [0, -0.44950350817126544, 8.51], "blind": true},
  ],
  facade: {"bay": 3.15, "pitch": 3.65, "sill": 0.53, "rhythm": 0, "start": 0},
  slug: "botanische-tuin-grote-kas-amsterdam",
  description: "Botanische tuin, grote kas in Amsterdam. Het model omvat kasvoet, glaskap. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
