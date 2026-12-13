// Egelantiersstraat 71 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172902",
  origin: [120627.11,487758.68],
  groundHeight: 43.361,
  groundSamplePoints: [[-1.326,3.78],[-0.502,4.061],[-2.151,3.499],[-1.665,4.774]],
  groundNapM: 0.371,
  parts: [
  {
    vertices: [
      [-1.788,2.127,-0.55],
      [-1.791,2.203,-0.55],
      [0.759,3.071,-0.55],
      [2.56,-1.883,-0.55],
      [-0.759,-3.081,-0.55],
      [-2.506,1.853,-0.55],
      [-0.759,-3.081,6.447],
      [2.56,-1.883,6.386],
      [-1.791,2.203,6.375],
      [-1.788,2.127,6.376],
      [0.759,3.071,6.329],
      [-2.506,1.853,6.39],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [7,4,3],
      [4,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,10],
      [10,2,1],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [5,11,9],
      [9,0,5],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.758,3.064],[-2.54,1.94]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.88,0.72],[4.07,5.67,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 6.31,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-71-amsterdam",
  name: "Egelantiersstraat 71 (Amsterdam)",
  description: "Egelantiersstraat 71 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00858/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
