// Amstelveenseweg 627 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 627",
  origin: [118913.24, 482858.4],
  degrees: -1.24,
  nap: 0.34,
  geoid: 43.051,
  samples: [[-7.35, 16.69], [-8.29, 13.67], [-7.62, -17.32], [-2.04, -20.7]],
  ids: ["0363100012125520"],
  references: [],
  parts: [
    {"name": "Logiesgebouw", "top": 9.96, "rings": [[[-7.41, 16.03], [8.95, 16.46], [6.3, 6.06], [6.86, -16.88], [-6.6, -17.19], [-7.05, 1.71], [-5.85, 1.76], [-5.89, 3.81], [-7.09, 3.78]]], "rim": true},
    {"name": "Installatieopbouw", "top": 11.26, "rings": [[[-4.0, 1.0], [-4.0, 6.0], [0.0, 6.0], [0.0, 1.0]]], "blind": true},
  ],
  facade: {"bay": 3.07, "pitch": 3.46, "sill": 0.57, "rhythm": 0, "start": 0},
  slug: "amstelveenseweg-627-amsterdam",
  description: "Amstelveenseweg 627 in Amsterdam. Het model omvat logiesgebouw, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
