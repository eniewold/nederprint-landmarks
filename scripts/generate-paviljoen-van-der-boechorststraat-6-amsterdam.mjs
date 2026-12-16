// Van der Boechorststraat 6 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Paviljoen Van der Boechorststraat 6",
  origin: [119151.73, 483078.18],
  degrees: 12.31,
  nap: -0.68,
  geoid: 43.047,
  samples: [[27.6, 23.22], [14.81, 20.89], [13.29, -21.25], [25.21, -18.22]],
  ids: ["0363100012157108"],
  references: ["https://www.amsterdamumc.nl/nl/locatie-vumc/adres"],
  parts: [
    {"name": "Geknikte laagbouw", "top": 7.28, "rings": [[[-31.56, -6.58], [-28.67, 4.7], [-25.33, 3.84], [-24.39, 7.51], [-9.0, 3.57], [-8.25, 3.65], [-7.71, 4.33], [-3.9, 19.23], [-0.57, 20.15], [-0.49, 19.87], [13.33, 23.7], [14.79, 18.41], [24.53, 21.19], [28.03, 8.7], [21.59, 6.91], [24.7, -4.28], [18.26, -6.07], [21.38, -17.25], [10.33, -20.36], [8.78, -14.76], [-0.88, -17.43], [-2.43, -11.84], [-11.8, -14.43], [-17.27, -13.03], [-18.9, -19.43], [-24.2, -18.08], [-24.35, -18.41], [-33.01, -14.17], [-31.1, -6.7]]], "rim": true},
    {"name": "Lichtkap", "top": 9.68, "rings": [[[10.0, 4.0], [8.0, -4.0], [-4.0, -6.0], [-10.0, -1.0]]], "blind": true},
    {"name": "Ronde dakopbouw", "top": 10.08, "rings": [[[12.55, 12.49], [12.16, 11.56], [11.44, 10.84], [10.51, 10.45], [9.49, 10.45], [8.56, 10.84], [7.84, 11.56], [7.45, 12.49], [7.45, 13.51], [7.84, 14.44], [8.56, 15.16], [9.49, 15.55], [10.51, 15.55], [11.44, 15.16], [12.16, 14.44], [12.55, 13.51]]], "blind": true},
  ],
  facade: {"bay": 3.25, "pitch": 3.65, "sill": 0.85, "rhythm": 3, "start": 0},
  slug: "paviljoen-van-der-boechorststraat-6-amsterdam",
  description: "Paviljoen Van der Boechorststraat 6 in Amsterdam. Het model omvat geknikte laagbouw, lichtkap, ronde dakopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
