// Gustav Mahlerlaan 7–27 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Gustav Mahlerlaan 7–27",
  origin: [120182.88, 483275.47],
  degrees: -0.12,
  nap: -0.6,
  geoid: 43.041,
  samples: [[23.31, 28.33], [-22.19, 28.23], [-21.54, -41.77], [22.93, -29.17]],
  ids: ["0363100012250615"],
  references: [],
  parts: [
    {"name": "Hof en doorgang", "top": 2.0, "rings": [[[-18.58, -41.6], [-18.58, -25.33], [-21.48, -25.51], [-21.32, 28.24], [22.6, 28.24], [22.85, -25.51], [-12.38, -25.33], [-12.38, -41.6]]]},
    {"name": "Noordelijke vleugel", "top": 32.2, "rings": [[[-21.32, 28.24], [22.6, 28.24], [22.69, 9.0], [-21.38, 9.0]]], "rim": true},
    {"name": "Zuidelijke vleugel", "top": 26.6, "rings": [[[22.85, -25.51], [-2.0, -25.38], [-2.0, -10.0], [22.77, -10.0]]], "rim": true},
    {"name": "Trapsgewijze helling", "top": 24.6, "rings": [[[-12.38, -25.33], [-12.38, -28.0], [-18.58, -28.0], [-18.58, -25.33], [-21.48, -25.51], [-21.44, -10.0], [0.0, -10.0], [0.0, -25.39]]], "plane": [0.83, 0, 24.6]},
    {"name": "Installatieopbouw", "top": 33.6, "rings": [[[-8.0, 14.0], [-8.0, 22.0], [9.0, 22.0], [9.0, 14.0]]], "blind": true},
  ],
  facade: {"bay": 4.14, "pitch": 3.62, "sill": 0.61, "rhythm": 2, "start": 0},
  slug: "gustav-mahlerlaan-7-27-amsterdam",
  description: "Gustav Mahlerlaan 7–27 in Amsterdam. Het model omvat hof en doorgang, noordelijke vleugel, zuidelijke vleugel, trapsgewijze helling, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
