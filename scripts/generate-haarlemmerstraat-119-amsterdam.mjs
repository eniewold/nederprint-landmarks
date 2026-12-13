// Haarlemmerstraat 119 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168429",
  origin: [121157.0,488223.08],
  groundHeight: 45.538,
  groundSamplePoints: [[6.832,7.333],[7.593,6.625],[6.071,8.041],[7.547,8.102]],
  groundNapM: 2.548,
  parts: [
  {
    vertices: [
      [4.392,7.753,-0.55],
      [7.437,4.922,-0.55],
      [-4.393,-7.768,-0.55],
      [-7.436,-4.937,-0.55],
      [-4.011,-1.262,-0.55],
      [-0.731,-3.839,-0.55],
      [5.716,6.522,-0.55],
      [5.716,6.522,12.166],
      [4.392,7.753,8.555],
      [-2.691,-2.299,12.376],
      [-2.691,-2.299,4.82],
      [-0.731,-3.839,4.853],
      [-0.731,-3.839,7.948],
      [7.437,4.922,7.978],
      [-4.011,-1.262,4.798],
      [-7.436,-4.937,4.805],
      [-4.393,-7.768,4.861],
      [-4.011,-1.262,9.043],
    ],
    faces: [
      [4,2,3],
      [6,4,0],
      [6,1,5],
      [2,4,5],
      [4,6,5],
      [0,8,6],
      [7,6,8],
      [12,10,11],
      [10,12,9],
      [6,7,13],
      [13,1,6],
      [1,13,11],
      [11,5,1],
      [12,11,13],
      [14,4,3],
      [3,15,14],
      [15,3,2],
      [2,16,15],
      [17,14,10],
      [10,9,17],
      [14,0,4],
      [14,17,8],
      [0,14,8],
      [5,11,2],
      [16,2,11],
      [7,9,13],
      [12,13,9],
      [7,17,9],
      [17,7,8],
      [14,15,10],
      [11,10,16],
      [16,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.435,4.929],[4.39,7.76]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.41,0.72],[4.49,6.25,0.58],[7.15,8.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.56,
    sill: true,
    ledge: 3.93,
    top: {"center":2.08,"width":3.08,"peak":11.97,"eave":9.41,"form":"tuit","depth":0.17},
  },
  {
    line: [[-7.438,-4.931],[-4.394,-7.761]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.14,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerstraat-119-amsterdam",
  name: "Haarlemmerstraat 119 (Amsterdam)",
  description: "Haarlemmerstraat 119 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track12_Sphere_00687/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003783?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
