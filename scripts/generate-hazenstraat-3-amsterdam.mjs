// Hazenstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168982",
  origin: [120448.82,487119.06],
  groundHeight: 43.978,
  groundSamplePoints: [[-3.741,-1.595],[-4.094,-0.711],[-3.388,-2.478],[-4.716,-1.985]],
  groundNapM: 0.988,
  parts: [
  {
    vertices: [
      [-2.769,0.568,-0.55],
      [-2.86,0.804,-0.55],
      [1.788,2.812,-0.55],
      [3.226,-0.621,-0.55],
      [-1.781,-2.873,-0.55],
      [-3.091,0.406,-0.55],
      [-1.781,-2.873,12.417],
      [3.226,-0.621,12.541],
      [-2.86,0.804,12.457],
      [-2.769,0.568,12.455],
      [1.788,2.812,12.571],
      [-3.091,0.406,12.447],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [9,1,0],
      [1,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,7],
      [7,3,2],
      [6,5,4],
      [5,6,11],
      [5,11,0],
      [9,0,11],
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
    line: [[-3.193,0.673],[-1.781,-2.861]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.34,0.72],[4.42,6.26,0.58],[7.16,9.01,0.58],[9.91,11.76,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.4,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-3-amsterdam",
  name: "Hazenstraat 3 (Amsterdam)",
  description: "Hazenstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00555/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
