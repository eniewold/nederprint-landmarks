// Gustav Mahlerlaan 1208–1244 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Gustav Mahlerlaan 1208–1244",
  origin: [119608.31, 483361.69],
  degrees: -0.14,
  nap: -0.43,
  geoid: 43.042,
  samples: [[30.38, 23.13], [-30.62, 22.99], [-30.5, -23.01], [30.0, -23.37]],
  ids: ["0363100012247112"],
  references: [],
  parts: [
    {"name": "Binnenhof", "top": 2.63, "rings": [[[29.99, -22.5], [-30.0, -22.47], [-29.97, 22.49], [29.97, 22.51]]]},
    {"name": "Noordzijde", "top": 5.43, "rings": [[[-29.97, 22.49], [29.97, 22.51], [29.98, 9.0], [-29.98, 9.0]]]},
    {"name": "Westblok", "top": 10.43, "rings": [[[-29.98, 10.0], [-17.0, 10.0], [-17.0, -6.0], [-29.99, -6.0]]], "rim": true},
    {"name": "Oostblok", "top": 35.43, "rings": [[[29.98, -7.0], [12.0, -7.0], [12.0, 17.0], [29.97, 17.0]]], "rim": true},
    {"name": "Zuidtoren", "top": 47.43, "rings": [[[29.99, -22.5], [-30.0, -22.47], [-29.99, -5.0], [29.98, -5.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 49.43, "rings": [[[2.0, -18.0], [2.0, -9.0], [17.0, -9.0], [17.0, -18.0]]], "blind": true},
  ],
  facade: {"bay": 3.8, "pitch": 3.83, "sill": 0.68, "rhythm": 4, "start": 0},
  slug: "gustav-mahlerlaan-1208-1244-amsterdam",
  description: "Gustav Mahlerlaan 1208–1244 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — binnenhof, noordzijde, westblok, oostblok, zuidtoren, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
