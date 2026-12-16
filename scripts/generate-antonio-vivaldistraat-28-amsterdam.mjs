// Antonio Vivaldistraat 2–8 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Antonio Vivaldistraat 2–8",
  origin: [120770.22, 483151.0],
  degrees: -0.26,
  nap: -0.74,
  geoid: 43.041,
  samples: [[21.88, 33.85], [-19.07, 22.66], [-27.86, -24.38], [23.14, -24.65]],
  ids: ["0363100012114072"],
  references: [],
  parts: [
    {"name": "Rondgang", "top": 9.74, "rings": [[[-15.5, 20.94], [-12.1, 20.94], [-12.1, 30.0], [21.01, 30.03], [21.02, 29.79], [23.35, 29.79], [23.35, 20.28], [21.01, 20.28], [20.97, -24.58], [-27.11, -24.56], [-27.13, -10.98], [-15.5, -10.99]], [[-1.96, -11.16], [13.92, -11.16], [13.95, 20.69], [-1.93, 20.68]]], "rim": true},
    {"name": "Hoekgebouw", "top": 12.74, "rings": [[[-15.0, 20.94], [-4.0, 21.0], [-4.0, -13.0], [19.0, -13.0], [19.0, -24.0], [-19.0, -24.0], [-19.0, -13.0], [-15.0, -13.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 14.14, "rings": [[[-12.0, -20.0], [-12.0, -17.0], [-3.0, -17.0], [-3.0, -20.0]]], "blind": true},
  ],
  facade: {"bay": 4.2, "pitch": 3.66, "sill": 0.72, "rhythm": 3, "start": 0},
  slug: "antonio-vivaldistraat-28-amsterdam",
  description: "Antonio Vivaldistraat 2–8 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — rondgang, hoekgebouw, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
