// Parnassusweg 220 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Voormalig gerechtsgebouw Parnassusweg",
  origin: [119582.52, 483795.88],
  degrees: 3.2,
  nap: 0.58,
  geoid: 43.036,
  samples: [[28.0, 39.87], [-31.6, 39.7], [-31.32, -35.94], [34.32, -35.1]],
  ids: ["0363100012153698"],
  references: ["https://zuidas.nl/blog/2024/12/24/stand-van-zaken-in-buurt-parnas/"],
  parts: [
    {"name": "Voet", "top": 1.27, "rings": [[[-31.49, -35.16], [-31.31, 38.12], [-13.99, 38.15], [-13.96, 21.41], [-1.43, 21.43], [-1.46, 39.75], [24.07, 39.79], [24.1, 21.7], [28.45, 21.71], [28.46, 18.42], [38.66, 18.44], [38.68, 7.2], [28.25, 7.18], [28.25, 4.94], [30.5, 4.94], [30.56, -35.06]]]},
    {"name": "Hoofdgebouw", "top": 14.42, "rings": [[[-31.49, -35.16], [-31.43, -10.0], [-15.0, -10.0], [-15.0, 38.15], [-13.99, 38.15], [-13.96, 21.41], [-1.43, 21.43], [-1.46, 39.75], [24.07, 39.79], [24.1, 21.7], [28.45, 21.71], [28.46, 18.42], [38.66, 18.44], [38.68, 7.2], [28.25, 7.18], [28.25, 4.94], [30.5, 4.94], [30.56, -35.06]]], "rim": true},
    {"name": "Hoge vleugel", "top": 29.42, "rings": [[[13.0, 5.0], [30.5, 4.94], [30.56, -35.06], [13.0, -35.09]]], "rim": true},
    {"name": "Installatieopbouw", "top": 33.42, "rings": [[[17.0, -26.0], [17.0, -6.0], [28.0, -6.0], [28.0, -26.0]]], "blind": true},
  ],
  facade: {"bay": 5.4, "pitch": 3.68, "sill": 0.9, "rhythm": 2, "start": 0},
  slug: "voormalig-gerechtsgebouw-parnassusweg-amsterdam",
  description: "Voormalig gerechtsgebouw Parnassusweg op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — voet, hoofdgebouw, hoge vleugel, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
