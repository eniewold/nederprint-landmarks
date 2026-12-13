// Goudsbloemstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169137",
  origin: [120882.24,488253.65],
  groundHeight: 43.495,
  groundSamplePoints: [[1.907,-8.146],[0.547,-8.457],[3.267,-7.834],[2.141,-9.169]],
  groundNapM: 0.505,
  parts: [
  {
    vertices: [
      [4.325,-6.196,-0.55],
      [-1.115,-7.442,-0.55],
      [-4.328,6.222,-0.55],
      [1.112,7.469,-0.55],
      [2.465,1.715,-0.55],
      [-2.998,0.568,-0.55],
      [1.727,-6.791,-0.55],
      [-1.115,-7.442,8.675],
      [1.727,-6.791,12.369],
      [-4.328,6.222,4.149],
      [-2.998,0.568,4.053],
      [-0.218,1.151,12.345],
      [-0.218,1.151,4.06],
      [-2.998,0.568,8.746],
      [1.112,7.469,4.164],
      [4.325,-6.196,8.962],
      [2.465,1.715,4.067],
      [2.465,1.715,8.843],
    ],
    faces: [
      [4,0,6],
      [6,1,5],
      [5,2,3],
      [5,4,6],
      [4,5,3],
      [7,1,6],
      [6,8,7],
      [10,2,5],
      [2,10,9],
      [10,13,12],
      [11,12,13],
      [2,9,3],
      [14,3,9],
      [10,5,1],
      [10,7,13],
      [7,10,1],
      [16,17,15],
      [0,4,16],
      [16,15,0],
      [15,6,0],
      [6,15,8],
      [12,11,17],
      [17,16,12],
      [3,14,16],
      [16,4,3],
      [13,7,8],
      [8,11,13],
      [8,15,11],
      [17,11,15],
      [9,10,12],
      [16,14,12],
      [9,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.114,-7.452],[4.326,-6.207]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.42,0.6],[4.5,6.27,0.58],[7.17,8.94,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.58,
    sill: true,
    ledge: 3.94,
    top: {"center":2.79,"width":4.5,"peak":12.23,"eave":9.43,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-18-amsterdam",
  name: "Goudsbloemstraat 18 (Amsterdam)",
  description: "Goudsbloemstraat 18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01493/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
