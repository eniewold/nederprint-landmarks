// Reguliersdwarsstraat 29 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168395",
  origin: [121152.41,486635.52],
  groundHeight: 43.756,
  groundSamplePoints: [[-1.594,-4.699],[-2.543,-4.419],[-0.645,-4.979],[-1.891,-5.706]],
  groundNapM: 0.766,
  parts: [
  {
    vertices: [
      [0.687,-3.959,-0.55],
      [-3.108,-2.839,-0.55],
      [-1.085,3.345,-0.55],
      [0.834,2.78,-0.55],
      [1.239,4.017,-0.55],
      [3.128,3.459,-0.55],
      [-3.108,-2.839,9.852],
      [0.687,-3.959,9.919],
      [1.239,4.017,9.732],
      [0.834,2.78,9.757],
      [3.128,3.459,9.765],
      [-1.085,3.345,9.724],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,0],
      [7,0,10],
      [2,11,3],
      [9,3,11],
      [11,2,1],
      [1,6,11],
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
    line: [[-3.11,-2.844],[0.686,-3.964]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.52,0.72],[4.6,6.44,0.58],[7.34,9.18,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.82,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-29-amsterdam",
  name: "Reguliersdwarsstraat 29 (Amsterdam)",
  description: "Reguliersdwarsstraat 29 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/13/TMX7316010203-002932/pano_0002_000017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
