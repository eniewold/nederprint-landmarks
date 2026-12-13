// Hoogte Kadijk 182–192 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180503",
  origin: [123031.15,486813.79],
  groundHeight: 44.393,
  groundSamplePoints: [[-3.839,-6.577],[-1.446,-7.97],[-6.232,-5.184],[-4.367,-7.485]],
  groundNapM: 1.403,
  parts: [
  {
    vertices: [
      [-1.617,8.207,-0.55],
      [7.944,2.618,-0.55],
      [1.624,-8.198,-0.55],
      [-7.949,-2.627,-0.55],
      [7.944,2.618,11.498],
      [-1.617,8.207,11.499],
      [1.624,-8.198,11.461],
      [-7.949,-2.627,11.461],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.947,2.619],[-1.614,8.208]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.68,0.631],[3.87,5.51,0.631],[6.52,8.17,0.631],[9.18,10.82,0.631]],
    depth: 0.41,
    arch: 0,
    crown: 11.46,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[-7.946,-2.625],[1.626,-8.196]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.67,0.631],[3.86,5.5,0.631],[6.51,8.14,0.631],[9.15,10.78,0.631]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-182192-amsterdam",
  name: "Hoogte Kadijk 182–192 (Amsterdam)",
  description: "Hoogte Kadijk 182–192 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track06_Sphere_00052/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
