// Botanische tuin, zuidkas · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Botanische tuin, zuidkas",
  origin: [119070.02, 482852.41],
  degrees: -0.34,
  nap: -1.31,
  geoid: 43.051,
  samples: [[17.23, -0.56], [-18.76, -1.27], [-15.75, -3.25], [14.76, -4.57]],
  ids: ["0363100012184474"],
  references: [],
  parts: [
    {"name": "Kasvoet", "top": 3.86, "rings": [[[14.97, -3.32], [-14.97, -3.32], [-14.97, 3.33], [14.97, 3.33]]]},
    {"name": "Glaskap", "top": 5.01, "rings": [[[14.97, -3.32], [-14.97, -3.32], [-14.97, 0.0], [14.97, 0.0]]], "plane": [0, 0.3458064070403112, 5.01], "blind": true},
    {"name": "Glaskap", "top": 5.01, "rings": [[[14.97, 3.33], [14.97, 0.0], [-14.97, 0.0], [-14.97, 3.33]]], "plane": [0, -0.3458064070403112, 5.01], "blind": true},
  ],
  facade: {"bay": 3.15, "pitch": 3.65, "sill": 0.53, "rhythm": 0, "start": 0},
  slug: "botanische-tuin-zuidkas-amsterdam",
  description: "Botanische tuin, zuidkas in Amsterdam. Het model omvat kasvoet, glaskap. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
