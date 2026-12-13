// Nieuwmarkt 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181804",
  origin: [121859.15,487230.06],
  groundHeight: 44.788,
  groundSamplePoints: [[-4.859,-0.327],[-5.073,2.997],[-4.645,-3.651],[-5.907,-0.395]],
  groundNapM: 1.798,
  parts: [
  {
    vertices: [
      [2.157,7.638,-0.55],
      [4.621,-6.187,-0.55],
      [-3.084,-6.889,-0.55],
      [-3.94,6.406,-0.55],
      [-0.95,7.011,-0.55],
      [0.068,-6.602,-0.55],
      [0.068,-6.602,17.276],
      [4.621,-6.187,12.106],
      [-0.95,7.011,17.146],
      [-3.94,6.406,12.95],
      [-3.084,-6.889,12.885],
      [2.157,7.638,13.585],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [3,9,4],
      [8,4,9],
      [10,3,2],
      [3,10,9],
      [10,2,5],
      [5,6,10],
      [0,11,7],
      [7,1,0],
      [4,8,11],
      [11,0,4],
      [9,6,8],
      [6,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.157,7.639],[-3.94,6.407]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.87,0.648],[4.95,7.19,0.58],[8.09,10.32,0.58],[11.22,13.45,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.09,
    sill: true,
    ledge: 4.39,
    top: {"center":3.11,"width":5.14,"peak":16.99,"eave":13.94,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.94,6.407],[-3.084,-6.888]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.71,0.547],[4.79,6.91,0.547],[7.81,9.93,0.547],[10.83,12.95,0.547]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwmarkt-25-amsterdam",
  name: "Nieuwmarkt 25 (Amsterdam)",
  description: "Nieuwmarkt 25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03636/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003878?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
