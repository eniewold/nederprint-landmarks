// Hildegard von Bingenstraat 6–54 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "The Pulse of Amsterdam",
  origin: [119465.37, 483415.83],
  degrees: -0.48,
  nap: -1.03,
  geoid: 43.042,
  samples: [[77.2, 21.57], [-67.25, 15.36], [-67.43, -23.15], [60.52, -16.07]],
  ids: ["0363100012255102"],
  references: ["https://zuidas.nl/construction-project/the-pulse/", "https://www.stichtinghoogbouw.nl/projectbezoek-the-pulse/"],
  parts: [
    {"name": "Bioscoop en gedeelde plint", "top": 20.0, "rings": [[[-66.94, -22.39], [-67.17, 11.42], [77.33, 20.88], [56.88, -14.38], [33.12, -16.0], [26.76, -12.38], [24.36, -12.5], [23.85, -13.06], [19.5, -13.34], [18.91, -12.82], [18.41, -13.41], [14.1, -13.68], [13.5, -13.14], [12.98, -13.75], [8.73, -14.02], [8.15, -13.51], [7.64, -14.09], [3.35, -14.36], [2.78, -13.85], [2.29, -14.42], [-2.05, -14.7], [-2.62, -14.2], [-3.11, -14.77], [-7.45, -15.04], [-8.02, -14.54], [-8.47, -15.1], [-12.83, -15.38], [-13.4, -14.88], [-13.87, -15.44], [-18.23, -15.72], [-18.8, -15.22], [-19.25, -15.78], [-23.6, -16.07], [-24.17, -15.57], [-24.65, -16.12], [-28.98, -16.4], [-29.55, -15.9], [-30.03, -16.46], [-35.08, -16.65], [-35.94, -19.38], [-38.31, -19.53], [-38.97, -21.6], [-65.95, -23.31]]], "rim": true},
    {"name": "Daktuin", "top": 35.0, "rings": [[[39.73, 18.41], [28.0, -7.0], [-38.0, -13.0], [-51.0, 11.0], [14.69, 16.77]]], "rim": true},
    {"name": "Woontoren", "top": 82.0, "rings": [[[-65.95, -23.31], [-66.94, -22.39], [-67.0, 11.43], [-58.25, 12.0], [-37.0, 12.0], [-50.74, -22.35]]], "rim": true},
    {"name": "Glazen erker", "top": 77.0, "rings": [[[-38.0, 10.0], [-47.0, -17.0], [-53.0, -17.0], [-42.0, 10.0]]], "rim": true},
    {"name": "Penthouse", "top": 85.0, "rings": [[[-41.43, 9.0], [-53.08, -20.12], [-64.0, -20.81], [-64.0, 9.0]]], "rim": true},
    {"name": "Kantoortoren", "top": 81.0, "rings": [[[42.27, -15.38], [19.0, -7.0], [28.49, 17.68], [77.33, 20.88], [56.34, -14.42]]], "rim": true},
    {"name": "Terrassen aan de oostgevel", "top": 91.0, "rings": [[[30.41, 17.08], [74.35, 19.77], [54.81, -13.09], [44.27, -13.97], [21.6, -5.81]]], "rim": true},
    {"name": "Schuine kroon", "top": 92.6, "rings": [[[32.51, 14.21], [68.87, 16.43], [53.02, -10.23], [44.67, -10.93], [25.5, -4.03]]], "rim": true},
    {"name": "Daklicht", "top": 95.0, "rings": [[[36.0, 14.02], [36.0, -7.38], [34.0, -6.66], [34.0, 13.9]]], "blind": true},
    {"name": "Daklicht", "top": 95.0, "rings": [[[40.0, 14.0], [42.0, 14.0], [42.0, -8.0], [40.0, -8.0]]], "blind": true},
    {"name": "Daklicht", "top": 95.0, "rings": [[[46.0, 14.0], [48.0, 14.0], [48.0, -8.0], [46.0, -8.0]]], "blind": true},
    {"name": "Daklicht", "top": 95.0, "rings": [[[52.0, -8.0], [52.0, 14.0], [54.0, 14.0], [54.0, -8.0]]], "blind": true},
  ],
  facade: {"bay": 4.25, "pitch": 3.94, "sill": 0.53, "rhythm": 3, "start": 0},
  facadeZones: [{"westOf": -35, "bay": 3.3, "rhythm": 2, "sill": 0.88}],
  slug: "the-pulse-of-amsterdam",
  description: "The Pulse of Amsterdam op de Amsterdamse Zuidas. Het model omvat de volgende bouwdelen en dakvormen — bioscoop en gedeelde plint, daktuin, woontoren, glazen erker, penthouse, kantoortoren, terrassen aan de oostgevel, schuine kroon, daklicht. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
