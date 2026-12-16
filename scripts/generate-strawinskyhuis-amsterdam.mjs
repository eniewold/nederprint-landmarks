// Strawinskylaan 10 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Strawinskyhuis",
  origin: [119883.42, 483830.12],
  degrees: 3.12,
  nap: 0.87,
  geoid: 43.035,
  samples: [[35.57, 21.73], [-35.02, 22.07], [-33.95, -22.56], [35.19, -21.82]],
  ids: ["0363100012070306"],
  references: ["https://zuidas.nl/blog/2024/06/07/binnenkijken-in-licht-en-open-strawinskyhuis/"],
  parts: [
    {"name": "Kantoorvleugels", "top": 15.13, "rings": [[[34.04, 6.77], [35.08, 3.34], [35.4, -0.24], [35.08, -3.31], [34.03, -6.74], [34.03, -21.6], [-34.32, -21.58], [-34.34, 21.57], [34.04, 21.61]]], "rim": true},
    {"name": "Atrium", "top": 17.13, "rings": [[[-26.0, -6.0], [-26.0, 6.0], [27.0, 6.0], [27.0, -6.0]]], "rim": true},
    {"name": "Daklicht", "top": 18.53, "rings": [[[-18.0, -5.0], [-18.0, 5.0], [-16.0, 5.0], [-16.0, -5.0]]], "blind": true},
    {"name": "Daklicht", "top": 18.53, "rings": [[[-12.0, -5.0], [-12.0, 5.0], [-10.0, 5.0], [-10.0, -5.0]]], "blind": true},
    {"name": "Daklicht", "top": 18.53, "rings": [[[-6.0, -5.0], [-6.0, 5.0], [-4.0, 5.0], [-4.0, -5.0]]], "blind": true},
    {"name": "Daklicht", "top": 18.53, "rings": [[[0.0, -5.0], [0.0, 5.0], [2.0, 5.0], [2.0, -5.0]]], "blind": true},
    {"name": "Daklicht", "top": 18.53, "rings": [[[6.0, -5.0], [6.0, 5.0], [8.0, 5.0], [8.0, -5.0]]], "blind": true},
    {"name": "Daklicht", "top": 18.53, "rings": [[[12.0, -5.0], [12.0, 5.0], [14.0, 5.0], [14.0, -5.0]]], "blind": true},
    {"name": "Daklicht", "top": 18.53, "rings": [[[18.0, -5.0], [18.0, 5.0], [20.0, 5.0], [20.0, -5.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 18.13, "rings": [[[-20.0, -20.0], [-20.0, -10.0], [-15.0, -10.0], [-15.0, -20.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 18.13, "rings": [[[-20.0, 10.0], [-20.0, 20.0], [-15.0, 20.0], [-15.0, 10.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 18.13, "rings": [[[15.0, -20.0], [15.0, -10.0], [20.0, -10.0], [20.0, -20.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 18.13, "rings": [[[15.0, 10.0], [15.0, 20.0], [20.0, 20.0], [20.0, 10.0]]], "blind": true},
  ],
  facade: {"bay": 4.3, "pitch": 3.75, "sill": 0.51, "rhythm": 3, "start": 0},
  slug: "strawinskyhuis-amsterdam",
  description: "Strawinskyhuis op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — kantoorvleugels, atrium, daklicht, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
