// Tichelstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173173",
  origin: [120511.57,488066.83],
  groundHeight: 43.523,
  groundSamplePoints: [[-3.679,-0.985],[-3.991,-0.011],[-3.368,-1.958],[-4.68,-1.304]],
  groundNapM: 0.533,
  parts: [
  {
    vertices: [
      [-1.772,-2.52,-0.55],
      [-3.017,1.375,-0.55],
      [1.951,2.524,-0.55],
      [2.87,-1.445,-0.55],
      [2.331,0.882,-0.55],
      [-2.434,-0.448,-0.55],
      [-1.772,-2.52,5.848],
      [2.87,-1.445,5.54],
      [-2.434,-0.448,8.558],
      [1.951,2.524,6.563],
      [-3.017,1.375,6.343],
      [2.331,0.882,8.514],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,0,3],
      [0,7,6],
      [6,5,0],
      [5,6,8],
      [1,10,2],
      [9,2,10],
      [10,1,5],
      [5,8,10],
      [2,9,4],
      [11,4,9],
      [4,11,7],
      [7,3,4],
      [10,8,9],
      [11,9,8],
      [6,11,8],
      [11,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.016,1.374],[-1.771,-2.521]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.66,0.72],[4.74,6.25,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.89,
    sill: true,
    ledge: 4.18,
    top: {"center":2.04,"width":3.01,"peak":9.39,"eave":6.74,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tichelstraat-1-12173173-amsterdam",
  name: "Tichelstraat 1 (Amsterdam)",
  description: "Tichelstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00269/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005116?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
