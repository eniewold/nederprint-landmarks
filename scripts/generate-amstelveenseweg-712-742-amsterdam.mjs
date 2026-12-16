// Amstelveenseweg 712–742 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 712–742",
  origin: [118838.9, 482928.57],
  degrees: 0.17,
  nap: 0.62,
  geoid: 43.05,
  samples: [[17.93, 27.13], [-36.07, 27.29], [-2.28, -44.31], [17.72, -44.87]],
  ids: ["0363100012095967"],
  references: [],
  parts: [
    {"name": "Woonvleugels langs het water", "top": 13.68, "rings": [[[-30.97, 25.98], [-28.23, 25.93], [-28.23, 25.38], [-14.14, 25.36], [-14.13, 25.97], [-11.42, 25.96], [-11.41, 25.38], [10.58, 25.38], [10.59, 24.37], [11.94, 24.37], [11.94, 27.36], [16.91, 27.35], [16.9, 22.98], [15.56, 22.98], [15.56, 19.02], [16.91, 19.04], [16.93, -2.86], [17.48, -2.86], [17.53, -5.57], [16.9, -5.56], [16.91, -19.77], [17.49, -19.76], [17.5, -22.49], [16.9, -22.47], [16.92, -36.55], [17.51, -36.54], [17.5, -39.25], [16.9, -39.24], [16.91, -44.63], [1.55, -44.62], [1.75, 2.3], [2.75, 2.31], [2.71, 9.95], [1.45, 9.95], [1.44, 11.23], [-6.28, 11.23], [-6.29, 10.23], [-36.3, 10.05], [-36.3, 25.39], [-30.98, 25.38]]], "rim": true},
    {"name": "Installatieopbouw", "top": 15.38, "rings": [[[-30.0, 16.0], [-30.0, 20.0], [-26.0, 20.0], [-26.0, 16.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 15.38, "rings": [[[-14.0, 16.0], [-14.0, 20.0], [-10.0, 20.0], [-10.0, 16.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 15.38, "rings": [[[8.0, 16.0], [8.0, 20.0], [12.0, 20.0], [12.0, 16.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 15.38, "rings": [[[8.0, -36.0], [8.0, -32.0], [12.0, -32.0], [12.0, -36.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 15.38, "rings": [[[8.0, -20.0], [8.0, -16.0], [12.0, -16.0], [12.0, -20.0]]], "blind": true},
    {"name": "Installatieopbouw", "top": 15.38, "rings": [[[8.0, -5.0], [8.0, -1.0], [12.0, -1.0], [12.0, -5.0]]], "blind": true},
  ],
  facade: {"bay": 3.72, "pitch": 3.2, "sill": 0.61, "rhythm": 3, "start": 0},
  slug: "amstelveenseweg-712-742-amsterdam",
  description: "Amstelveenseweg 712–742 in Amsterdam. Het model omvat woonvleugels langs het water, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
