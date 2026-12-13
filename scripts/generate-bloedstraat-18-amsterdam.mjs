// Bloedstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177898",
  origin: [121772.45,487326.29],
  groundHeight: 43.697,
  groundSamplePoints: [[2.572,6.234],[3.94,5.777],[1.205,6.692],[2.905,7.23]],
  groundNapM: 0.707,
  parts: [
  {
    vertices: [
      [-0.59,5.869,-0.55],
      [4.88,4.038,-0.55],
      [0.589,-5.872,-0.55],
      [-4.881,-4.041,-0.55],
      [2.43,4.858,-0.55],
      [-1.659,-5.119,-0.55],
      [-1.659,-5.119,15.334],
      [0.589,-5.872,12.687],
      [-0.59,5.869,12.723],
      [-4.881,-4.041,12.481],
      [4.88,4.038,12.512],
      [2.43,4.858,15.398],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [9,0,3],
      [0,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,2],
      [7,2,10],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.879,4.039],[-0.591,5.869]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.615],[4.29,6.36,0.615],[7.37,9.43,0.615],[10.44,12.5,0.615]],
    depth: 0.41,
    arch: 0,
    crown: 13.14,
    sill: false,
    ledge: 3.62,
    top: {"center":2.88,"width":4.69,"peak":15.53,"eave":12.99,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.881,-4.041],[0.588,-5.871]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.13,0.615],[4.32,6.42,0.615],[7.43,9.52,0.615],[10.53,12.63,0.615]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloedstraat-18-amsterdam",
  name: "Bloedstraat 18 (Amsterdam)",
  description: "Bloedstraat 18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00012/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002956?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
