// Amstelveenseweg 575–585 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 575–585",
  origin: [118913.58, 483037.74],
  degrees: 0.0,
  nap: -1.31,
  geoid: 43.049,
  samples: [[8.67, 19.01], [4.67, 21.01], [4.67, -20.49], [8.67, -17.99]],
  ids: ["0363100012081961", "0363100012073189", "0363100012066082", "0363100012071744", "0363100012115263", "0363100012143007"],
  references: [],
  parts: [
    {"name": "Zes rijwoningen", "top": 8.71, "rings": [[[-5.56, -18.14], [-5.56, -17.27], [-6.22, -16.77], [-6.22, -15.25], [-5.56, -14.75], [-5.56, -9.07], [-6.22, -8.57], [-6.22, -7.05], [-5.56, -6.55], [-5.56, -5.18], [-6.22, -4.68], [-6.22, -3.16], [-5.56, -2.66], [-5.56, 3.02], [-6.22, 3.52], [-6.22, 5.04], [-5.56, 5.54], [-5.56, 6.91], [-6.22, 7.41], [-6.22, 8.93], [-5.56, 9.43], [-5.56, 15.11], [-6.22, 15.61], [-6.22, 17.13], [-5.56, 17.63], [-5.56, 18.5], [4.94, 18.5], [4.94, 0.18], [8.94, 0.18], [8.94, -5.86], [4.94, -5.86], [4.94, -18.14]]]},
    {"name": "Doorlopende kap", "top": 11.91, "rings": [[[-5.2, -18.14], [-5.2, 18.5], [0.0, 18.5], [0.0, -18.14]]], "plane": [0.6153846153846152, 0, 11.91], "blind": true},
    {"name": "Doorlopende kap", "top": 11.91, "rings": [[[0.0, -18.14], [0.0, 18.5], [4.94, 18.5], [4.94, 0.18], [5.2, 0.18], [4.94, -18.14]]], "plane": [-0.6153846153846152, 0, 11.91], "blind": true},
    {"name": "Installatieopbouw", "top": 12.81, "rings": [[[-1.0, -12.75], [-1.0, -11.25], [0.65, -11.25], [0.65, -12.75]]], "blind": true},
    {"name": "Installatieopbouw", "top": 12.81, "rings": [[[-1.0, -6.75], [-1.0, -5.25], [0.65, -5.25], [0.65, -6.75]]], "blind": true},
    {"name": "Installatieopbouw", "top": 12.81, "rings": [[[-1.0, -0.75], [-1.0, 0.75], [0.65, 0.75], [0.65, -0.75]]], "blind": true},
    {"name": "Installatieopbouw", "top": 12.81, "rings": [[[-1.0, 5.25], [-1.0, 6.75], [0.65, 6.75], [0.65, 5.25]]], "blind": true},
    {"name": "Installatieopbouw", "top": 12.81, "rings": [[[-1.0, 11.25], [-1.0, 12.75], [0.65, 12.75], [0.65, 11.25]]], "blind": true},
  ],
  facade: {"bay": 3, "pitch": 3.28, "sill": 0.65, "rhythm": 2, "start": 0},
  slug: "amstelveenseweg-575-585-amsterdam",
  description: "Amstelveenseweg 575–585 in Amsterdam. Het model omvat zes rijwoningen, doorlopende kap, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
