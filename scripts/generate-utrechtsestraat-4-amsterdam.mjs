// Utrechtsestraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178844",
  origin: [121639.72,486533.53],
  groundHeight: 44.546,
  groundSamplePoints: [[6.774,1.623],[6.509,2.788],[7.039,0.458],[7.798,1.856]],
  groundNapM: 1.556,
  parts: [
  {
    vertices: [
      [-6.064,0.925,-0.55],
      [4.928,3.641,-0.55],
      [5.99,-1.018,-0.55],
      [-4.928,-3.626,-0.55],
      [5.475,1.24,-0.55],
      [-5.514,-1.279,-0.55],
      [4.928,3.641,15.002],
      [-6.064,0.925,15.332],
      [-5.514,-1.279,17.926],
      [5.475,1.24,17.817],
      [-4.928,-3.626,14.983],
      [5.99,-1.018,15.001],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [1,6,4],
      [9,4,6],
      [10,5,3],
      [5,10,8],
      [10,3,2],
      [2,11,10],
      [4,9,11],
      [11,2,4],
      [7,8,6],
      [9,6,8],
      [10,9,8],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.988,-1.007],[4.927,3.653]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.39,0.518],[4.47,6.42,0.518],[7.32,9.27,0.518],[10.17,12.12,0.518],[13.02,14.97,0.518]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.61,
    sill: true,
    ledge: 3.91,
    top: {"center":2.39,"width":3.7,"peak":18.0,"eave":15.46,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-4-amsterdam",
  name: "Utrechtsestraat 4 (Amsterdam)",
  description: "Utrechtsestraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track01_Sphere_00295/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
