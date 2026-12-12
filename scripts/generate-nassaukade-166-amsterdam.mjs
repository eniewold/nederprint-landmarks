// Nassaukade 166 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163545",
  origin: [120070.47,487097.12],
  groundHeight: 43.545,
  groundSamplePoints: [[7.951,2.067],[7.54,3.657],[8.363,0.477],[8.968,2.33]],
  groundNapM: 0.555,
  parts: [
  {
    vertices: [
      [-7.458,1.438,-0.55],
      [5.822,4.907,-0.55],
      [7.469,-1.454,-0.55],
      [6.72,-1.632,-0.55],
      [-5.797,-4.921,-0.55],
      [5.822,4.907,14.838],
      [-7.458,1.438,14.74],
      [-5.797,-4.921,14.769],
      [6.72,-1.632,14.862],
      [7.469,-1.454,14.868],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [0,6,1],
      [5,1,6],
      [6,0,4],
      [4,7,6],
      [7,4,3],
      [3,8,7],
      [8,3,2],
      [2,9,8],
      [1,5,2],
      [9,2,5],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.468,-1.452],[5.821,4.909]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,3.8,0.72],[4.65,7.13,0.65],[8.43,10.91,0.65],[11.96,14.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.8,
    sill: false,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-166-amsterdam",
  name: "Nassaukade 166",
  description: "De gevel aan de waterzijde is circa 6,57 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00637/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
