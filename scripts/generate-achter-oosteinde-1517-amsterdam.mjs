// Achter Oosteinde 15–17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183034",
  origin: [122001.0,485863.08],
  groundHeight: 44.009,
  groundSamplePoints: [[4.736,1.134],[5.136,-0.519],[4.336,2.788],[5.757,1.382]],
  groundNapM: 1.019,
  parts: [
  {
    vertices: [
      [-2.629,-4.13,-0.55],
      [-4.213,2.457,-0.55],
      [2.623,4.112,-0.55],
      [4.224,-2.501,-0.55],
      [-3.644,0.089,-0.55],
      [3.963,-1.421,-0.55],
      [-2.629,-4.13,2.919],
      [4.224,-2.501,2.911],
      [2.623,4.112,6.178],
      [-4.213,2.457,6.166],
      [3.963,-1.421,6.2],
      [3.963,-1.421,2.777],
      [-3.644,0.089,2.397],
      [-3.644,0.089,6.175],
      [-0.879,-3.538,2.896],
      [-0.879,-3.538,6.195],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [7,0,3],
      [0,7,6],
      [1,9,2],
      [8,2,9],
      [2,8,11],
      [11,5,2],
      [10,11,8],
      [12,1,4],
      [12,13,9],
      [1,12,9],
      [5,11,3],
      [7,3,11],
      [12,4,0],
      [0,6,12],
      [13,12,14],
      [14,15,13],
      [10,14,11],
      [14,10,15],
      [14,12,6],
      [7,11,14],
      [14,6,7],
      [9,13,8],
      [10,8,13],
      [15,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.225,-2.49],[2.623,4.123]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.16,0.524],[4.24,5.47,0.524]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.11,
    sill: true,
    ledge: 3.68,
  },
  {
    line: [[2.623,4.123],[-4.213,2.468]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.18,0.542],[4.26,5.49,0.542]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "achter-oosteinde-1517-amsterdam",
  name: "Achter Oosteinde 15–17 (Amsterdam)",
  description: "Achter Oosteinde 15–17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track12_Sphere_00186/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002635?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
