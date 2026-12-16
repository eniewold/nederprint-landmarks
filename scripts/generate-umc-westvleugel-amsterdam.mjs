// Amstelveenseweg 587–593 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amsterdam UMC – westvleugel",
  origin: [118967.14, 483052.48],
  degrees: -0.31,
  nap: -0.35,
  geoid: 43.048,
  samples: [[19.21, 74.88], [-24.33, 80.64], [-23.99, -74.36], [27.51, -73.58]],
  ids: ["0363100012237884"],
  references: ["https://www.amsterdamumc.nl/nl/locatie-vumc/adres"],
  parts: [
    {"name": "Entree aan de Amstelveenseweg", "top": 5.35, "rings": [[[8.72, 76.91], [8.72, 72.96], [9.17, 72.96], [9.18, 71.19], [19.71, 71.22], [19.73, 22.57], [23.43, 22.53], [23.18, -1.72], [24.0, -1.72], [24.0, -4.92], [23.18, -4.93], [23.19, -14.24], [24.0, -14.24], [24.0, -52.0], [-23.65, -52.0], [-23.7, 79.0], [8.79, 79.0], [9.17, 76.91]]]},
    {"name": "Oostelijke ruggengraat", "top": 22.35, "rings": [[[-7.0, -41.0], [-7.0, 49.0], [10.0, 49.0], [10.0, -41.0]]], "rim": true},
    {"name": "Dwarsvleugel met daktuin", "top": 25.35, "rings": [[[-23.66, -33.0], [10.0, -33.0], [10.0, -47.0], [-23.66, -47.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 26.65, "rings": [[[-22.0, -44.0], [-22.0, -41.0], [-14.0, -41.0], [-14.0, -44.0]]], "blind": true},
    {"name": "Dwarsvleugel met daktuin", "top": 25.35, "rings": [[[-23.68, 13.0], [10.0, 13.0], [10.0, -10.0], [-23.67, -10.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 26.65, "rings": [[[-22.0, -7.0], [-22.0, -4.0], [-14.0, -4.0], [-14.0, -7.0]]], "blind": true},
    {"name": "Dwarsvleugel met daktuin", "top": 25.35, "rings": [[[-23.69, 53.0], [10.0, 53.0], [10.0, 36.0], [-23.69, 36.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 26.65, "rings": [[[-22.0, 39.0], [-22.0, 42.0], [-14.0, 42.0], [-14.0, 39.0]]], "blind": true},
    {"name": "Verbinding met ziekenhuis", "top": 10.35, "rings": [[[23.18, -1.72], [25.7, -1.7], [25.71, -4.91], [9.0, -5.0], [9.0, 6.0], [23.26, 6.0]]]},
    {"name": "Kopgebouw aan de weg", "top": 9.35, "rings": [[[-23.7, 80.26], [8.55, 80.26], [9.17, 76.91], [8.72, 76.91], [8.72, 72.96], [9.17, 72.96], [9.18, 71.19], [11.0, 71.2], [11.0, 69.0], [-23.7, 69.0]]], "rim": true},
  ],
  facade: {"bay": 5.5, "pitch": 4.2, "sill": 0.72, "rhythm": 3, "start": 0},
  slug: "umc-westvleugel-amsterdam",
  description: "Amsterdam UMC – westvleugel in Amsterdam. Het model omvat entree aan de amstelveenseweg, oostelijke ruggengraat, dwarsvleugel met daktuin, installatieopbouw, verbinding met ziekenhuis, kopgebouw aan de weg. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
