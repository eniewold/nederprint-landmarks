// Amstelveenseweg 595 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 595",
  origin: [118989.96, 482945.32],
  degrees: -1.22,
  nap: -0.73,
  geoid: 43.05,
  samples: [[11.42, -5.83], [-11.38, 7.69], [-8.57, -6.75], [5.95, -7.45]],
  ids: ["0363100012242079"],
  references: [],
  parts: [
    {"name": "Paviljoen met gekartelde gevel", "top": 6.73, "rings": [[[-7.43, 6.16], [-7.41, 5.91], [-4.63, 6.2], [-1.39, 4.38], [-0.26, 6.44], [3.3, 4.44], [4.35, 6.32], [8.39, 6.41], [8.63, -5.68], [-8.46, -5.9], [-8.63, 6.14]]], "rim": true},
  ],
  facade: {"bay": 3.5, "pitch": 3.35, "sill": 0.64, "rhythm": 0, "start": 0},
  slug: "amstelveenseweg-595-amsterdam",
  description: "Amstelveenseweg 595 in Amsterdam. Het model omvat paviljoen met gekartelde gevel. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
