// Amstelveenseweg 588–592 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 588–592",
  origin: [118829.74, 483330.67],
  degrees: -0.33,
  nap: 0.66,
  geoid: 43.045,
  samples: [[3.93, 14.6], [-3.08, 15.56], [-3.9, -14.94], [3.6, -15.4]],
  ids: ["0363100012114037", "0363100012150228", "0363100012113778"],
  references: [],
  parts: [
    {"name": "Drie dienstwoningen", "top": 6.24, "rings": [[[-3.18, -14.76], [-3.2, 14.76], [3.18, 14.76], [3.19, -14.77]]], "rim": true},
    {"name": "Installatieopbouw", "top": 7.34, "rings": [[[-1.0, -6.0], [-1.0, -4.6], [1.0, -4.6], [1.0, -6.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 7.34, "rings": [[[-1.0, 4.0], [-1.0, 5.4], [1.0, 5.4], [1.0, 4.0]]], "blind": true},
  ],
  facade: {"bay": 3.23, "pitch": 3.1, "sill": 0.71, "rhythm": 3, "start": 0},
  slug: "amstelveenseweg-588-592-amsterdam",
  description: "Amstelveenseweg 588–592 in Amsterdam. Het model omvat drie dienstwoningen, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
