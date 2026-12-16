// Campusplein bij het Nieuwe Universiteitsgebouw · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Campusplein bij het Nieuwe Universiteitsgebouw",
  origin: [119291.82, 483095.19],
  degrees: -0.3,
  nap: -0.78,
  geoid: 43.047,
  samples: [[8.39, 7.1], [-8.11, 8.02], [-8.03, -7.98], [8.47, -7.4]],
  ids: ["0363100012243288"],
  references: [],
  parts: [
    {"name": "Toegangspaviljoen", "top": 4.78, "rings": [[[7.56, -7.42], [-7.58, -7.43], [-7.54, 7.42], [7.55, 7.44]]], "rim": true},
  ],
  facade: {"bay": 4.5, "pitch": 4.6, "sill": 0.68, "rhythm": 0, "start": 0},
  slug: "campusplein-bij-het-nieuwe-universiteitsgebouw-amsterdam",
  description: "Campusplein bij het Nieuwe Universiteitsgebouw in Amsterdam. Het model omvat toegangspaviljoen. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
