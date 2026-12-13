// Berenstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174614",
  origin: [120734.9,487070.0],
  groundHeight: 44.079,
  groundSamplePoints: [[-0.293,-3.982],[0.668,-4.077],[-1.255,-3.887],[-0.397,-5.027]],
  groundNapM: 1.089,
  parts: [
  {
    vertices: [
      [1.764,-2.813,-0.55],
      [-2.082,-2.432,-0.55],
      [-1.754,2.862,-0.55],
      [2.088,2.439,-0.55],
      [-2.048,-1.883,-0.55],
      [0.265,2.64,-0.55],
      [1.378,-2.775,-0.55],
      [2.088,2.439,13.117],
      [0.265,2.64,15.83],
      [-1.754,2.862,13.906],
      [-2.048,-1.883,13.824],
      [1.764,-2.813,13.112],
      [-2.048,-1.883,14.134],
      [-2.082,-2.432,13.609],
      [-0.003,-2.242,14.032],
      [-0.003,-2.242,15.776],
      [-1.739,-1.937,14.119],
      [1.378,-2.775,13.686],
      [1.205,-2.453,13.972],
    ],
    faces: [
      [4,2,5],
      [6,3,0],
      [4,6,1],
      [6,4,5],
      [3,6,5],
      [5,8,7],
      [7,3,5],
      [10,2,4],
      [2,10,9],
      [2,9,5],
      [8,5,9],
      [3,7,11],
      [11,0,3],
      [13,4,1],
      [10,13,12],
      [4,13,10],
      [14,15,16],
      [12,16,10],
      [13,1,6],
      [6,17,13],
      [11,6,0],
      [6,11,17],
      [15,14,18],
      [8,9,16],
      [16,15,8],
      [10,16,9],
      [12,13,16],
      [14,16,13],
      [17,18,14],
      [17,14,13],
      [8,15,7],
      [11,7,18],
      [18,17,11],
      [18,7,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.083,-2.448],[1.763,-2.829]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.93,0.72],[5.01,7.29,0.58],[8.19,10.47,0.58],[11.37,13.65,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.29,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "berenstraat-4-amsterdam",
  name: "Berenstraat 4 (Amsterdam)",
  description: "Berenstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track06_Sphere_00056/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002516?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
