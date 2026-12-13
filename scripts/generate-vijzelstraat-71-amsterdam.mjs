// Vijzelstraat 71 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175163",
  origin: [121326.7,486420.85],
  groundHeight: 44.205,
  groundSamplePoints: [[3.504,-0.772],[3.881,0.991],[3.127,-2.535],[4.531,-0.991]],
  groundNapM: 1.215,
  parts: [
  {
    vertices: [
      [1.432,-4.01,-0.55],
      [-2.926,-3.014,-0.55],
      [-1.427,3.995,-0.55],
      [2.939,3.042,-0.55],
      [0.517,3.571,-0.55],
      [-0.769,-3.506,-0.55],
      [2.939,3.042,14.244],
      [0.517,3.571,15.545],
      [-2.926,-3.014,14.416],
      [-0.769,-3.506,15.511],
      [1.432,-4.01,14.328],
      [-1.427,3.995,14.56],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.429,3.988],[-2.928,-3.019]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.05,0.551],[5.13,7.49,0.551],[8.39,10.76,0.551],[11.66,14.02,0.551]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.66,
    sill: true,
    ledge: 4.57,
  },
  {
    line: [[1.43,-4.015],[2.938,3.036]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.0,0.555],[5.08,7.4,0.555],[8.3,10.63,0.555],[11.53,13.86,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelstraat-71-amsterdam",
  name: "Vijzelstraat 71 (Amsterdam)",
  description: "Vijzelstraat 71 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01104/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005292?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
