// Maurice Ravellaan 4 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Maurice Ravellaan 4",
  origin: [120579.43, 483360.76],
  degrees: -0.25,
  nap: -0.92,
  geoid: 43.039,
  samples: [[38.32, 1.16], [-38.68, 0.32], [-38.13, -10.68], [38.37, -10.34]],
  ids: ["0363100012250228"],
  references: [],
  parts: [
    {"name": "Terrassen", "top": 3.32, "rings": [[[37.66, -10.13], [10.94, -10.17], [10.94, -8.31], [-10.93, -8.29], [-10.93, -10.15], [-37.64, -10.18], [-37.71, 9.66], [37.73, 9.65]]]},
    {"name": "Clubgebouw", "top": 7.42, "rings": [[[28.0, 9.65], [28.0, -10.15], [10.94, -10.17], [10.94, -8.31], [-10.93, -8.29], [-10.93, -10.15], [-29.0, -10.17], [-29.0, 9.65]]], "rim": true},
    {"name": "Zuidelijke uitbouw", "top": 7.42, "rings": [[[27.0, -9.0], [27.0, -5.0], [34.0, -5.0], [34.0, -9.0]]], "rim": true},
  ],
  facade: {"bay": 3.05, "pitch": 3.7, "sill": 0.66, "rhythm": 4, "start": 0},
  slug: "maurice-ravellaan-4-amsterdam",
  description: "Maurice Ravellaan 4 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — terrassen, clubgebouw, zuidelijke uitbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
