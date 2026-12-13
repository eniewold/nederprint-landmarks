// Westermarkt 70 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174404",
  origin: [120725.55,487508.13],
  groundHeight: 44.619,
  groundSamplePoints: [[-0.118,-2.173],[-1.6,-2.09],[1.365,-2.255],[-0.176,-3.221]],
  groundNapM: 1.629,
  parts: [
  {
    vertices: [
      [2.924,-0.982,-0.55],
      [-3.007,-0.653,-0.55],
      [-2.915,0.996,-0.55],
      [3.015,0.668,-0.55],
      [2.924,-0.982,3.054],
      [3.015,0.668,4.038],
      [-2.915,0.996,4.068],
      [-3.007,-0.653,3.087],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [7,2,1],
      [2,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.008,-0.66],[2.923,-0.99]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.628]],
    depth: 0.41,
    arch: 0,
    crown: 3.33,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-70-amsterdam",
  name: "Westermarkt 70 (Amsterdam)",
  description: "Westermarkt 70 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track31_Sphere_00102/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004853?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
