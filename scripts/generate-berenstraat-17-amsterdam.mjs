// Berenstraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169020",
  origin: [120700.58,487053.69],
  groundHeight: 43.916,
  groundSamplePoints: [[0.583,9.078],[-0.786,9.163],[1.952,8.993],[0.648,10.126]],
  groundNapM: 0.926,
  parts: [
  {
    vertices: [
      [-2.238,7.917,-0.55],
      [3.239,7.577,-0.55],
      [2.249,-7.896,-0.55],
      [-3.227,-7.546,-0.55],
      [2.263,-7.671,-0.55],
      [-3.211,-7.311,-0.55],
      [0.529,7.745,-0.55],
      [-2.238,7.917,10.481],
      [-3.211,-7.311,10.535],
      [2.249,-7.896,10.265],
      [2.263,-7.671,10.614],
      [-3.211,-7.311,10.633],
      [-3.227,-7.546,10.269],
      [3.239,7.577,10.687],
      [0.529,7.745,14.895],
      [-3.152,-7.316,10.631],
      [-0.303,-4.743,14.887],
    ],
    faces: [
      [5,2,3],
      [5,0,6],
      [6,1,4],
      [2,5,4],
      [5,6,4],
      [7,0,5],
      [5,8,7],
      [4,10,9],
      [9,2,4],
      [12,5,3],
      [8,12,11],
      [5,12,8],
      [6,14,13],
      [13,1,6],
      [9,3,2],
      [3,9,12],
      [0,7,6],
      [14,6,7],
      [1,13,10],
      [10,4,1],
      [11,15,8],
      [7,16,14],
      [16,7,8],
      [16,8,15],
      [13,14,16],
      [16,10,13],
      [10,16,15],
      [15,11,12],
      [15,9,10],
      [9,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.237,7.561],[-2.239,7.901]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.68,0.592],[3.87,5.51,0.592],[6.52,8.16,0.592],[9.17,10.81,0.592]],
    depth: 0.41,
    arch: 0,
    crown: 11.45,
    sill: false,
    ledge: 3.2,
    top: {"center":2.74,"width":4.41,"peak":14.86,"eave":11.3,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.228,-7.561],[2.247,-7.911]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.57,0.592],[3.76,5.3,0.592],[6.31,7.84,0.592],[8.85,10.38,0.592]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "berenstraat-17-amsterdam",
  name: "Berenstraat 17 (Amsterdam)",
  description: "Berenstraat 17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track06_Sphere_00063/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002516?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
