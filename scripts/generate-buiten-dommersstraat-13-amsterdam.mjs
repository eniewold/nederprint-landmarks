// Buiten Dommersstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176643",
  origin: [120904.14,488517.98],
  groundHeight: 44.961,
  groundSamplePoints: [[-5.027,4.431],[-5.625,3.767],[-4.429,5.095],[-5.808,5.133]],
  groundNapM: 1.971,
  parts: [
  {
    vertices: [
      [-5.22,2.202,-0.55],
      [-2.829,4.86,-0.55],
      [6.249,-3.76,-0.55],
      [5.109,-4.927,-0.55],
      [2.099,-2.248,-0.55],
      [0.882,-3.409,-0.55],
      [2.099,-2.248,9.324],
      [6.249,-3.76,9.324],
      [-2.829,4.86,9.274],
      [-5.22,2.202,9.307],
      [0.882,-3.409,9.34],
      [5.109,-4.927,9.339],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [8,1,0],
      [0,9,8],
      [9,0,5],
      [5,10,9],
      [6,5,4],
      [5,6,10],
      [6,4,3],
      [3,11,6],
      [2,7,3],
      [11,3,7],
      [1,8,2],
      [7,2,8],
      [6,11,7],
      [9,10,6],
      [7,8,6],
      [9,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.828,4.856],[-5.22,2.199]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.6,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.24,
    sill: false,
    ledge: 3.39,
  },
  {
    line: [[2.099,-2.251],[5.109,-4.931]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.88,0.72],[4.07,5.85,0.65],[6.86,8.64,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-dommersstraat-13-amsterdam",
  name: "Buiten Dommersstraat 13 (Amsterdam)",
  description: "Buiten Dommersstraat 13 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track07_Sphere_00034/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003035?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
