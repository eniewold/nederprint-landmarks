// Moerbeienstraat 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012116625",
  origin: [121861.17,491423.47],
  groundHeight: 44.244,
  groundSamplePoints: [[4.821,-1.325],[4.489,-2.53],[5.154,-0.12],[5.834,-1.604]],
  groundNapM: 1.254,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.855,-3.361,-0.55],
      [-4.179,-1.42,-0.55],
      [-2.849,3.4,-0.55],
      [4.185,1.459,-0.55],
      [-4.179,-1.42,7.204],
      [2.855,-3.361,7.211],
      [4.185,1.459,7.199],
      [-2.849,3.4,7.193],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.855,-3.376],[4.185,1.444]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.16,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-18-amsterdam",
  name: "Moerbeienstraat 18",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00117/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
