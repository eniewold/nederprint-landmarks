// Van der Boechorststraat, RDC ADORE · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Research en Diagnostiek Centrum ADORE",
  origin: [119142.9, 482930.61],
  degrees: 0.07,
  nap: -0.68,
  geoid: 43.049,
  samples: [[27.39, 34.11], [-27.61, 34.17], [-26.69, -35.83], [27.31, -34.89]],
  ids: ["0363100012255015"],
  references: ["https://www.adore.amsterdamumc.nl/het-gebouw-en-de-faciliteiten/"],
  parts: [
    {"name": "Entree en binnenhof", "top": 10.0, "rings": [[[-26.59, 33.87], [-21.38, 33.87], [-20.98, 34.93], [25.61, 34.94], [26.05, 34.5], [26.05, 33.91], [26.48, 33.91], [26.52, -34.89], [-26.55, -34.76]]]},
    {"name": "Labvleugels", "top": 23.0, "rings": [[[-26.59, 33.87], [-21.38, 33.87], [-20.98, 34.93], [25.61, 34.94], [26.05, 34.5], [26.05, 33.91], [26.48, 33.91], [26.52, -34.89], [-26.55, -34.76]], [[-10.0, 10.0], [-10.0, -14.0], [9.0, -14.0], [9.0, 10.0]]], "rim": true},
    {"name": "Technische verdieping", "top": 26.0, "rings": [[[-21.0, 26.0], [21.0, 26.0], [21.0, -22.0], [-21.0, -22.0]], [[-11.0, 12.0], [-11.0, -15.0], [10.0, -15.0], [10.0, 12.0]]], "rim": true, "blind": true},
    {"name": "Patio met lichtkap", "top": 16.0, "rings": [[[-10.0, -14.0], [-10.0, 10.0], [9.0, 10.0], [9.0, -14.0]]]},
    {"name": "Glasrib", "top": 17.2, "rings": [[[-10.0, -11.0], [-10.0, -9.85], [9.0, -9.85], [9.0, -11.0]]], "blind": true},
    {"name": "Glasrib", "top": 17.2, "rings": [[[-10.0, -7.0], [-10.0, -5.85], [9.0, -5.85], [9.0, -7.0]]], "blind": true},
    {"name": "Glasrib", "top": 17.2, "rings": [[[-10.0, -3.0], [-10.0, -1.85], [9.0, -1.85], [9.0, -3.0]]], "blind": true},
    {"name": "Glasrib", "top": 17.2, "rings": [[[-10.0, 1.0], [-10.0, 2.15], [9.0, 2.15], [9.0, 1.0]]], "blind": true},
    {"name": "Glasrib", "top": 17.2, "rings": [[[-10.0, 5.0], [-10.0, 6.15], [9.0, 6.15], [9.0, 5.0]]], "blind": true},
    {"name": "Glasrib", "top": 17.2, "rings": [[[-10.0, 9.0], [-10.0, 10.15], [9.0, 10.15], [9.0, 9.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 27.4, "rings": [[[-16.0, 2.0], [-16.0, 18.0], [-13.0, 18.0], [-13.0, 2.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 27.4, "rings": [[[13.0, 2.0], [13.0, 18.0], [16.0, 18.0], [16.0, 2.0]]], "blind": true},
  ],
  facade: {"bay": 3.62, "pitch": 4.44, "sill": 0.55, "rhythm": 4, "start": 0},
  slug: "research-en-diagnostiek-centrum-adore-amsterdam",
  description: "Research en Diagnostiek Centrum ADORE in Amsterdam. Het model omvat entree en binnenhof, labvleugels, technische verdieping, patio met lichtkap, glasrib, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
