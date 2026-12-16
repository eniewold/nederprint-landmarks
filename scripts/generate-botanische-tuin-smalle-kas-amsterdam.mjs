// Botanische tuin, smalle kas · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Botanische tuin, smalle kas",
  origin: [119096.47, 482887.45],
  degrees: -0.31,
  nap: -0.91,
  geoid: 43.05,
  samples: [[2.72, 11.81], [-1.78, 11.29], [-2.16, -11.21], [2.34, -10.69]],
  ids: ["0363100012184551"],
  references: [],
  parts: [
    {"name": "Kasvoet", "top": 3.26, "rings": [[[-1.69, 10.6], [1.69, 10.6], [1.69, -10.6], [-1.69, -10.6]]]},
    {"name": "Glaskap", "top": 4.41, "rings": [[[-1.69, -10.6], [-1.69, 10.6], [0.0, 10.6], [0.0, -10.6]]], "plane": [0.6801208268840286, 0, 4.41], "blind": true},
    {"name": "Glaskap", "top": 4.41, "rings": [[[0.0, -10.6], [0.0, 10.6], [1.69, 10.6], [1.69, -10.6]]], "plane": [-0.6801208268840286, 0, 4.41], "blind": true},
  ],
  facade: {"bay": 3.15, "pitch": 3.65, "sill": 0.53, "rhythm": 0, "start": 0},
  slug: "botanische-tuin-smalle-kas-amsterdam",
  description: "Botanische tuin, smalle kas in Amsterdam. Het model omvat kasvoet, glaskap. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
