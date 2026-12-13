// Oude Doelenstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178754",
  origin: [121564.59,487196.93],
  groundHeight: 44.81,
  groundSamplePoints: [[2.728,4.482],[3.73,3.887],[1.727,5.077],[3.265,5.384]],
  groundNapM: 1.82,
  parts: [
  {
    vertices: [
      [0.043,-4.577,-0.55],
      [-4.042,-2.135,-0.55],
      [-0.172,4.35,-0.55],
      [-0.09,4.299,-0.55],
      [0.032,4.5,-0.55],
      [3.976,2.179,-0.55],
      [4.038,2.119,-0.55],
      [3.564,2.422,-0.55],
      [-0.917,-4.003,-0.55],
      [-4.042,-2.135,14.238],
      [-0.917,-4.003,12.49],
      [-0.917,-4.003,14.237],
      [3.976,2.179,12.225],
      [3.564,2.422,12.347],
      [0.043,-4.577,12.204],
      [4.038,2.119,12.203],
      [-0.09,4.299,14.159],
      [-0.172,4.35,14.159],
      [3.564,2.422,14.155],
      [0.032,4.5,14.157],
    ],
    faces: [
      [3,4,7],
      [7,5,6],
      [7,0,8],
      [3,1,2],
      [0,7,6],
      [1,3,8],
      [7,8,3],
      [10,1,8],
      [10,11,9],
      [1,10,9],
      [7,13,12],
      [12,5,7],
      [14,8,0],
      [8,14,10],
      [5,12,15],
      [15,6,5],
      [2,17,16],
      [16,3,2],
      [17,2,1],
      [1,9,17],
      [6,15,0],
      [14,0,15],
      [4,19,13],
      [13,7,4],
      [18,13,19],
      [19,4,3],
      [3,16,19],
      [13,18,10],
      [11,10,18],
      [17,9,16],
      [18,19,16],
      [11,16,9],
      [11,18,16],
      [15,12,13],
      [10,14,13],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.041,2.131],[0.036,4.512]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.66,0.72],[3.85,5.49,0.65],[6.5,8.15,0.65],[9.16,10.81,0.65],[11.82,13.46,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.1,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-doelenstraat-4-amsterdam",
  name: "Oude Doelenstraat 4 (Amsterdam)",
  description: "Oude Doelenstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track13_Sphere_00011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004759?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
