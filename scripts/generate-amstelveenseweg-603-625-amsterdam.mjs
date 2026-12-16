// Amstelveenseweg 603–625 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "Amstelveenseweg 603–625",
  origin: [118918.87, 482894.07],
  degrees: -0.14,
  nap: -0.42,
  geoid: 43.051,
  samples: [[18.32, 24.22], [-9.18, 24.16], [5.5, -50.31], [8.5, -50.8]],
  ids: ["0363100012078273"],
  references: [],
  parts: [
    {"name": "Lage aanbouw", "top": 3.62, "rings": [[[3.72, -19.4], [-12.64, -19.51], [-12.87, 22.24], [20.4, 22.41], [20.47, 9.1], [1.43, 9.0], [1.47, 6.27], [4.52, 6.07], [4.77, -42.95], [5.66, -42.95], [5.66, -43.93], [4.78, -43.92], [4.8, -52.65], [0.99, -52.69], [0.87, -29.75]]]},
    {"name": "Westvleugel", "top": 10.42, "rings": [[[1.43, 9.0], [1.47, 6.27], [2.0, 6.24], [2.0, -19.41], [-12.64, -19.51], [-12.81, 12.0], [2.0, 12.0], [2.0, 9.0]]], "rim": true},
    {"name": "Noordelijke woonvleugel", "top": 18.42, "rings": [[[-12.87, 22.24], [20.4, 22.41], [20.47, 9.1], [-12.8, 9.0]]], "rim": true},
    {"name": "Installatieopbouw", "top": 19.62, "rings": [[[-11.0, 11.0], [-11.0, 15.0], [-7.0, 15.0], [-7.0, 11.0]]], "blind": true},
  ],
  facade: {"bay": 3.45, "pitch": 3.3, "sill": 0.51, "rhythm": 2, "start": 0},
  slug: "amstelveenseweg-603-625-amsterdam",
  description: "Amstelveenseweg 603–625 in Amsterdam. Het model omvat lage aanbouw, westvleugel, noordelijke woonvleugel, installatieopbouw. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
