// Gustav Mahlerlaan 1001–1041 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Gustav Mahlerlaan 1001–1041",
  origin: [119711.66, 483278.03],
  degrees: -0.09,
  nap: -0.53,
  geoid: 43.043,
  samples: [[15.05, 26.74], [-15.45, 26.7], [-15.37, -25.3], [14.13, -25.26]],
  ids: ["0363100012242117"],
  references: [],
  parts: [
    {"name": "Rechthoekig kantoor", "top": 26.53, "rings": [[[-13.47, -25.16], [-13.45, 22.78], [-10.24, 22.78], [-10.64, 23.55], [-10.57, 24.43], [-9.91, 25.23], [-9.07, 25.47], [-8.23, 25.24], [-7.56, 24.43], [-7.49, 23.56], [-7.89, 22.78], [-0.71, 22.77], [-0.7, 26.52], [13.1, 26.54], [13.1, -25.16]]], "rim": true},
    {"name": "Installatieopbouw", "top": 30.53, "rings": [[[-7.0, -13.0], [-7.0, 8.0], [8.0, 8.0], [8.0, -13.0]]], "blind": true},
  ],
  facade: {"bay": 4.7, "pitch": 3.8, "sill": 0.66, "rhythm": 2, "start": 0},
  slug: "gustav-mahlerlaan-1001-1041-amsterdam",
  description: "Gustav Mahlerlaan 1001–1041 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — rechthoekig kantoor, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
