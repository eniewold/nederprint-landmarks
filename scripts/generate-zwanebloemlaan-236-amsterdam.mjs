// Zwanebloemlaan 236 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012064588",
  origin: [128338.98,485125.36],
  groundHeight: 43.889,
  groundSamplePoints: [[4.848,5.518],[4.006,6.257],[5.69,4.778],[5.541,6.307]],
  groundNapM: 0.899,
  parts: [
  {
    vertices: [
      [2.274,5.978,-0.55],
      [5.642,3.02,-0.55],
      [-2.272,-5.991,-0.55],
      [-5.642,-3.034,-0.55],
      [5.642,3.02,11.836],
      [2.274,5.978,11.928],
      [-2.272,-5.991,11.628],
      [-5.642,-3.034,11.72],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.642,3.024],[2.273,5.982]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.69,0.65],[6.7,8.43,0.65],[9.44,11.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.81,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-236-amsterdam",
  name: "Zwanebloemlaan 236",
  description: "De gevel aan de waterzijde is circa 4,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00936/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
