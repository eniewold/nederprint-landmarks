// Parkeergarage aan de A10 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Parkeergarage VUmc aan de A10",
  origin: [119010.23, 483331.92],
  degrees: -0.44,
  nap: -1.39,
  geoid: 43.044,
  samples: [[49.99, 3.71], [-48.42, -8.54], [-35.89, -11.45], [46.1, -10.82]],
  ids: ["0363100012201598"],
  references: ["https://www.amsterdamumc.nl/nl/locatie-vumc/adres"],
  parts: [
    {"name": "Parkeerlagen", "top": 24.39, "rings": [[[-49.08, 7.76], [49.19, 8.05], [49.22, -7.0], [-49.05, -7.0]]], "rim": true},
    {"name": "Toegang", "top": 17.39, "rings": [[[0.18, -7.45], [-0.04, -9.3], [-4.33, -15.71], [-8.03, -15.72], [-2.77, -7.84], [-2.96, -7.46], [-10.0, -7.48], [-10.0, -6.0], [1.0, -6.0], [1.0, -7.45]]]},
    {"name": "Installatieopbouw", "top": 25.59, "rings": [[[-45.0, -3.0], [-45.0, 4.0], [-40.0, 4.0], [-40.0, -3.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 25.59, "rings": [[[40.0, -3.0], [40.0, 4.0], [45.0, 4.0], [45.0, -3.0]]], "blind": true},
  ],
  facade: {"bay": 7.5, "pitch": 2.77, "sill": 0.57, "rhythm": 3, "start": 0},
  slug: "parkeergarage-vumc-aan-de-a10-amsterdam",
  description: "Parkeergarage VUmc aan de A10 in Amsterdam. Het model omvat parkeerlagen, toegang, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
