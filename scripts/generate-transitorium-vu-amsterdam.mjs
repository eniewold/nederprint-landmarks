// Van der Boechorststraat 1–5 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Transitorium VU",
  origin: [119233.65, 483062.61],
  degrees: -0.21,
  nap: -0.44,
  geoid: 43.047,
  samples: [[25.91, 52.24], [-27.12, 59.54], [-25.7, -55.95], [35.82, -58.73]],
  ids: ["0363100012080966"],
  references: ["https://vu.nl/nl/over-de-vu/meer-over/openingstijden-vu-gebouwen"],
  parts: [
    {"name": "Vleugels rond twee hoven", "top": 15.44, "rings": [[[3.46, -31.17], [4.1, -31.17], [4.1, -27.82], [8.2, -27.82], [8.2, -31.17], [35.13, -31.15], [35.12, -58.7], [18.08, -58.64], [18.08, -52.76], [-23.36, -52.77], [-23.31, -31.98], [-27.35, -31.97], [-27.28, 21.94], [-20.71, 21.93], [-20.7, 25.22], [-27.27, 25.22], [-27.23, 58.7], [18.32, 58.86], [18.33, 50.59], [22.36, 50.59], [22.37, 37.47], [18.35, 37.47], [18.39, 7.86], [20.8, 7.86], [20.8, 9.66], [35.4, 9.65], [35.39, -6.15], [12.24, -6.14], [12.23, -19.83], [3.46, -19.82]], [[5.46, 37.46], [-14.46, 37.44], [-14.44, 21.94], [5.48, 21.96]], [[-0.33, -31.17], [-0.29, -19.82], [-14.38, -19.81], [-14.43, -31.17]]], "rim": true},
    {"name": "Centrale dakopbouw", "top": 19.44, "rings": [[[-6.0, -19.0], [-6.0, 11.0], [12.0, 11.0], [12.0, -19.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 17.44, "rings": [[[-22.0, 38.0], [-22.0, 51.0], [-12.0, 51.0], [-12.0, 38.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 17.44, "rings": [[[5.46, 37.46], [4.0, 37.46], [4.0, 49.0], [17.0, 49.0], [17.0, 37.0], [5.46, 37.0]]], "blind": true},
    {"name": "Zuidelijke lichtstraat", "top": 17.04, "rings": [[[-12.0, -47.0], [-12.0, -37.0], [27.0, -37.0], [27.0, -47.0]]], "blind": true},
  ],
  facade: {"bay": 4.3, "pitch": 3.87, "sill": 0.72, "rhythm": 3, "start": 0},
  slug: "transitorium-vu-amsterdam",
  description: "Transitorium VU in Amsterdam. Het model omvat vleugels rond twee hoven, centrale dakopbouw, installatieopbouw, zuidelijke lichtstraat. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
