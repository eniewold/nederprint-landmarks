// Oostenburgerpark 92–112 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169761",
  origin: [123549.96,486852.28],
  groundHeight: 44.548,
  groundSamplePoints: [[3.364,6.543],[0.141,8.199],[6.587,4.888],[3.844,7.477]],
  groundNapM: 1.558,
  parts: [
  {
    vertices: [
      [3.701,-8.659,-0.55],
      [-9.191,-2.037,-0.55],
      [-3.703,8.651,-0.55],
      [9.19,2.03,-0.55],
      [-9.191,-2.037,15.015],
      [3.701,-8.659,15.03],
      [9.19,2.03,15.043],
      [-3.703,8.651,15.028],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[9.194,2.032],[-3.699,8.653]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.83,0.655],[4.02,5.85,0.65],[6.86,8.68,0.65],[9.69,11.52,0.65],[12.53,14.35,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.99,
    sill: false,
    ledge: 3.35,
  },
  {
    line: [[-9.188,-2.035],[3.704,-8.658]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.83,0.655],[4.02,5.84,0.65],[6.85,8.67,0.65],[9.68,11.51,0.65],[12.52,14.34,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgerpark-92112-amsterdam",
  name: "Oostenburgerpark 92–112 (Amsterdam)",
  description: "Oostenburgerpark 92–112 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track43_Sphere_00018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001667?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
