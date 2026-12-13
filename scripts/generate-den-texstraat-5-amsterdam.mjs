// Den Texstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179437",
  origin: [121376.08,485796.88],
  groundHeight: 43.947,
  groundSamplePoints: [[-0.795,-8.094],[0.757,-8.256],[-2.346,-7.933],[-0.903,-9.139]],
  groundNapM: 0.957,
  parts: [
  {
    vertices: [
      [-3.757,-6.426,-0.55],
      [-2.373,7.337,-0.55],
      [0.066,7.092,-0.55],
      [0.018,6.628,-0.55],
      [3.796,6.247,-0.55],
      [2.448,-7.072,-0.55],
      [0.018,6.628,14.014],
      [0.066,7.092,14.007],
      [3.796,6.247,14.016],
      [-2.373,7.337,14.006],
      [-3.757,-6.426,14.189],
      [2.448,-7.072,14.194],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [9,1,0],
      [0,10,9],
      [1,9,2],
      [7,2,9],
      [10,0,5],
      [5,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.758,-6.429],[2.448,-7.074]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.89,0.649],[4.97,7.22,0.58],[8.12,10.36,0.58],[11.26,13.51,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.15,
    sill: true,
    ledge: 4.41,
  },
  {
    line: [[3.781,6.093],[0.018,6.625]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.84,0.72],[4.92,7.13,0.58],[8.03,10.23,0.58],[11.13,13.34,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-5-amsterdam",
  name: "Den Texstraat 5 (Amsterdam)",
  description: "Den Texstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track07_Sphere_00141/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
