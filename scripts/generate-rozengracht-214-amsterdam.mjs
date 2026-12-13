// Rozengracht 214 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168431",
  origin: [120247.89,487317.85],
  groundHeight: 44.074,
  groundSamplePoints: [[2.256,-5.648],[3.29,-5.237],[1.223,-6.058],[2.644,-6.623]],
  groundNapM: 1.084,
  parts: [
  {
    vertices: [
      [3.827,-3.584,-0.55],
      [-0.308,-5.226,-0.55],
      [-3.814,3.615,-0.55],
      [0.327,5.171,-0.55],
      [-0.308,-5.226,15.989],
      [3.827,-3.584,16.029],
      [0.327,5.171,15.605],
      [-3.814,3.615,15.562],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.309,-5.214],[3.825,-3.572]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.48,0.72],[4.56,6.57,0.58],[7.47,9.48,0.58],[10.38,12.39,0.58],[13.29,15.31,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.95,
    sill: true,
    ledge: 4.0,
  },
  {
    line: [[0.325,5.184],[-3.816,3.628]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.38,0.72],[4.46,6.4,0.58],[7.3,9.24,0.58],[10.14,12.07,0.58],[12.97,14.91,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-214-amsterdam",
  name: "Rozengracht 214 (Amsterdam)",
  description: "Rozengracht 214 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track18_Sphere_00191/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
