// Nieuwe Leliestraat 150 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174424",
  origin: [120378.28,487569.78],
  groundHeight: 43.387,
  groundSamplePoints: [[1.751,-4.653],[2.721,-4.274],[0.78,-5.032],[2.133,-5.631]],
  groundNapM: 0.397,
  parts: [
  {
    vertices: [
      [0.657,4.094,-0.55],
      [3.204,-2.646,-0.55],
      [-0.516,-4.112,-0.55],
      [-0.678,-4.164,-0.55],
      [-3.18,2.757,-0.55],
      [2.863,-1.743,-0.55],
      [0.59,-3.676,-0.55],
      [-0.678,-4.164,11.215],
      [-0.516,-4.112,11.217],
      [0.59,-3.676,8.328],
      [0.59,-3.676,11.228],
      [0.798,-3.095,8.372],
      [0.798,-3.095,11.227],
      [0.657,4.094,11.165],
      [-3.18,2.757,11.123],
      [3.204,-2.646,8.348],
      [2.863,-1.743,8.433],
      [2.863,-1.743,11.244],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [4,2,3],
      [6,4,5],
      [4,6,2],
      [7,3,2],
      [2,8,7],
      [9,2,6],
      [9,10,8],
      [2,9,8],
      [11,12,10],
      [10,9,11],
      [4,14,0],
      [13,0,14],
      [14,4,3],
      [3,7,14],
      [5,16,15],
      [15,1,5],
      [12,11,16],
      [16,17,12],
      [0,13,16],
      [16,5,0],
      [17,16,13],
      [9,6,1],
      [1,15,9],
      [8,10,12],
      [14,7,12],
      [17,13,12],
      [8,12,7],
      [14,12,13],
      [16,11,15],
      [9,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.682,-4.154],[3.201,-2.637]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.57,0.72],[3.76,5.23,0.65],[6.24,7.71,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.35,
    sill: false,
    ledge: 3.09,
    top: {"center":2.08,"width":3.09,"peak":11.23,"eave":8.2,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-150-amsterdam",
  name: "Nieuwe Leliestraat 150 (Amsterdam)",
  description: "Nieuwe Leliestraat 150 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00105/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
