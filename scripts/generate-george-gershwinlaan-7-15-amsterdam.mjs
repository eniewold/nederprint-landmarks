// George Gershwinlaan 7–15 · RD New, lokale assen in graden vanaf oost, peilen boven maaiveld (m).
import { office } from "./zuidas-kantoren.mjs";

await office({
  name: "George Gershwinlaan 7–15",
  origin: [120227.8, 483214.16],
  degrees: -0.08,
  nap: -0.19,
  geoid: 43.042,
  samples: [[8.43, 17.6], [-7.57, 17.58], [-7.52, -18.42], [8.47, -17.4]],
  ids: ["0363100012245763", "0363100012245764", "0363100012245765", "0363100012245766", "0363100012245767"],
  references: [],
  parts: [
    {"name": "Vijf stadswoningen", "top": 11.19, "rings": [[[-6.61, -17.12], [-6.59, 17.67], [5.48, 17.66], [5.48, 3.92], [7.96, 3.76], [7.96, -2.99], [7.95, -10.3], [5.46, -10.58], [5.44, -17.15]]], "rim": true},
    {"name": "Terugliggend dakhuis", "top": 14.19, "rings": [[[-2.0, -9.2], [-2.0, -4.8], [2.0, -4.8], [2.0, -9.2]]], "rim": true},
    {"name": "Terugliggend dakhuis", "top": 14.19, "rings": [[[-2.0, -2.2], [-2.0, 2.2], [2.0, 2.2], [2.0, -2.2]]], "rim": true},
    {"name": "Terugliggend dakhuis", "top": 14.19, "rings": [[[-2.0, 11.8], [-2.0, 16.2], [2.0, 16.2], [2.0, 11.8]]], "rim": true},
  ],
  facade: {"bay": 3.44, "pitch": 3.78, "sill": 0.52, "rhythm": 2, "start": 0},
  slug: "george-gershwinlaan-7-15-amsterdam",
  description: "George Gershwinlaan 7–15 in Amsterdam. Het model omvat vijf stadswoningen, terugliggend dakhuis. De raamverdeling is vereenvoudigd voor schaal 1:1000.",
});
