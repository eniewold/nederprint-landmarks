// Claude Debussylaan 54 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Claude Debussylaan 54",
  origin: [119824.44, 483434.86],
  degrees: 5.06,
  nap: 0.47,
  geoid: 43.04,
  samples: [[30.5, 17.77], [-28.17, 18.45], [-21.87, -23.77], [22.49, -21.68]],
  ids: ["0363100012109184"],
  references: [],
  parts: [
    {"name": "Lage achterbouw", "top": 6.53, "rings": [[[6.41, -21.35], [5.76, -15.37], [6.5, -15.29], [6.57, -12.78], [-6.51, -12.36], [-6.65, -16.66], [-5.95, -16.68], [-5.34, -22.63], [-17.92, -24.0], [-18.58, -17.99], [-17.26, -17.84], [-18.52, -12.46], [-21.19, -13.08], [-28.37, 17.72], [-16.45, 17.32], [-16.51, 15.6], [-10.39, 15.42], [-10.31, 17.12], [12.35, 16.35], [12.29, 14.64], [18.4, 14.42], [18.48, 16.16], [30.38, 15.76], [22.27, -10.93], [18.42, -9.79], [17.1, -14.12], [18.37, -14.0], [18.99, -19.99]]]},
    {"name": "Kantoor rond binnenhof", "top": 29.53, "rings": [[[-6.0, -16.68], [-5.34, -22.63], [-17.92, -24.0], [-18.58, -17.99], [-17.26, -17.84], [-18.52, -12.46], [-21.19, -13.08], [-28.37, 17.72], [-16.45, 17.32], [-16.51, 15.6], [-10.39, 15.42], [-10.31, 17.12], [12.35, 16.35], [12.29, 14.64], [18.4, 14.42], [18.48, 16.16], [30.38, 15.76], [22.27, -10.93], [18.42, -9.79], [17.1, -14.12], [18.37, -14.0], [18.99, -19.99], [6.41, -21.35], [5.94, -17.0], [7.0, -17.0], [7.0, -2.0], [-6.0, -2.0], [-6.0, -12.38], [-6.51, -12.36], [-6.65, -16.66]]], "rim": true},
    {"name": "Installatieopbouw", "top": 31.03, "rings": [[[-4.0, 2.0], [-4.0, 7.0], [5.0, 7.0], [5.0, 2.0]]], "blind": true},
  ],
  facade: {"bay": 5.2, "pitch": 3.77, "sill": 0.6, "rhythm": 3, "start": 0},
  slug: "claude-debussylaan-54-amsterdam",
  description: "Claude Debussylaan 54 op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — lage achterbouw, kantoor rond binnenhof, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
