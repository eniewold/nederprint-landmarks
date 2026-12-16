// Parnassusweg 775–795 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "The CubeHouse",
  origin: [119712.59, 483417.38],
  degrees: 8.43,
  nap: -0.05,
  geoid: 43.041,
  samples: [[17.27, 30.16], [-22.68, 30.02], [-22.63, -27.61], [24.32, -28.0]],
  ids: ["0363100012571974"],
  references: ["https://zuidas.nl/construction-project/cubehouse/", "https://zuidas.nl/blog/2023/04/12/omgevingsvergunning-cubehouse-ligt-ter-inzage/"],
  parts: [
    {"name": "Plint aan het spoor", "top": 18.0, "rings": [[[-18.91, 29.81], [-12.74, 29.25], [-13.06, 25.81], [-7.54, 25.3], [-7.22, 28.74], [-2.51, 28.31], [0.4, 24.85], [1.66, 25.22], [1.91, 27.88], [21.55, 26.1], [19.51, 6.17], [20.12, 6.14], [22.27, -12.42], [22.78, -12.6], [23.95, -24.27], [24.25, -24.25], [24.34, -25.52], [6.89, -26.51], [5.35, -24.7], [4.39, -22.53], [3.75, -14.0], [0.57, -14.17], [1.55, -26.6], [-21.72, -27.77], [-22.69, -9.08], [-18.89, -8.79], [-18.31, -2.7], [-21.89, -2.38]]], "rim": true},
    {"name": "Zuidblok", "top": 33.0, "rings": [[[0.57, -14.17], [1.55, -26.6], [-21.72, -27.77], [-22.69, -9.08], [-18.89, -8.79], [-18.31, -2.7], [-21.89, -2.38], [-20.84, 8.96], [3.0, 3.0], [3.0, -14.04]]], "rim": true},
    {"name": "Oostblok", "top": 42.0, "rings": [[[0.0, -14.2], [0.0, 17.0], [20.72, 17.94], [19.51, 6.17], [20.12, 6.14], [22.0, -10.1], [22.0, -25.65], [8.85, -26.4], [6.71, -26.31], [5.35, -24.7], [4.39, -22.53], [3.75, -14.0]], [[0.0, -16.71], [0.77, -16.68], [1.51, -26.07], [0.0, -26.0]]], "rim": true},
    {"name": "Gedraaide bovenbouw", "top": 56.0, "rings": [[[-20.47, 12.99], [-4.4, 24.91], [10.22, 7.58], [-8.24, -7.88], [-20.83, 9.09]]], "rim": true},
    {"name": "Terugliggend dak", "top": 59.0, "rings": [[[-4.87, 20.82], [5.99, 7.95], [-7.73, -3.53], [-18.37, 10.81]]], "rim": true},
  ],
  facade: {"bay": 4.6, "pitch": 4.87, "sill": 0.57, "rhythm": 3, "start": 0},
  slug: "the-cubehouse-amsterdam",
  description: "The CubeHouse op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — plint aan het spoor, zuidblok, oostblok, gedraaide bovenbouw, terugliggend dak. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
