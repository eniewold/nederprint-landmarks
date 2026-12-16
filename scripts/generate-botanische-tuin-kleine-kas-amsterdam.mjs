// Botanische tuin, kleine kas · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Botanische tuin, kleine kas",
  origin: [119091.55, 482849.56],
  degrees: -0.34,
  nap: -1.59,
  geoid: 43.051,
  samples: [[4.71, -2.28], [-5.79, -2.34], [-2.78, -3.83], [2.73, -4.79]],
  ids: ["0363100012184473"],
  references: [],
  parts: [
    {"name": "Kasvoet", "top": 3.74, "rings": [[[4.06, 3.04], [4.06, -3.04], [-4.05, -3.04], [-4.05, 3.04]]]},
    {"name": "Glaskap", "top": 4.89, "rings": [[[-4.05, 0.0], [4.06, 0.0], [4.06, -3.04], [-4.05, -3.04]]], "plane": [0, 0.3782127841154184, 4.89], "blind": true},
    {"name": "Glaskap", "top": 4.89, "rings": [[[-4.05, 3.04], [4.06, 3.04], [4.06, 0.0], [-4.05, 0.0]]], "plane": [0, -0.3782127841154184, 4.89], "blind": true},
  ],
  facade: {"bay": 3.15, "pitch": 3.65, "sill": 0.53, "rhythm": 0, "start": 0},
  slug: "botanische-tuin-kleine-kas-amsterdam",
  description: "Botanische tuin, kleine kas in Amsterdam. Het model omvat kasvoet, glaskap. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
