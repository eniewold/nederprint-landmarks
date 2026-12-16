// Amstelveenseweg 594 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 594",
  origin: [118826.76, 483200.09],
  degrees: -0.27,
  nap: 0.7,
  geoid: 43.047,
  samples: [[9.84, 32.71], [-11.66, 32.61], [-11.36, -31.39], [9.64, -31.79]],
  ids: ["0363100012077033"],
  references: [],
  parts: [
    {"name": "Dwarsgebouw", "top": 4.8, "rings": [[[16.91, 6.87], [16.9, -9.49], [6.09, -9.49], [6.09, -31.61], [-7.67, -31.61], [-7.66, -9.6], [-14.94, -9.6], [-14.94, 6.66], [-7.66, 6.65], [-7.67, 32.53], [6.1, 32.54], [6.09, 6.87]]]},
    {"name": "Langsgebouw", "top": 8.3, "rings": [[[-7.67, -31.61], [-7.66, -9.0], [6.0, -9.0], [6.0, -31.61]], [[-7.66, 6.0], [-7.67, 32.53], [6.0, 32.54], [6.0, 6.0]]], "rim": true},
    {"name": "Centrale lichtkap", "top": 6.3, "rings": [[[-4.0, -10.0], [-4.0, 7.0], [2.0, 7.0], [2.0, -10.0]]], "blind": true},
  ],
  facade: {"bay": 4.5, "pitch": 4.35, "sill": 0.93, "rhythm": 0, "start": 0},
  slug: "amstelveenseweg-594-amsterdam",
  description: "Amstelveenseweg 594 in Amsterdam. Het model omvat dwarsgebouw, langsgebouw, centrale lichtkap. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
