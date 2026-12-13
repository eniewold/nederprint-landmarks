// Rapenburg 79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170688",
  origin: [122451.44,487152.81],
  groundHeight: 44.534,
  groundSamplePoints: [[-2.952,-3.462],[-3.757,-2.776],[-2.146,-4.148],[-3.632,-4.262]],
  groundNapM: 1.544,
  parts: [
  {
    vertices: [
      [0.428,3.756,-0.55],
      [3.701,1.076,-0.55],
      [-0.465,-3.819,-0.55],
      [-3.687,-1.077,-0.55],
      [-3.237,-1.46,-0.55],
      [-3.201,-0.507,-0.55],
      [0.428,3.756,8.609],
      [-3.201,-0.507,8.056],
      [-3.201,-0.507,8.578],
      [-2.891,-0.921,7.803],
      [-2.891,-0.921,8.583],
      [-3.687,-1.077,6.41],
      [-0.465,-3.819,8.622],
      [3.701,1.076,8.658],
      [-3.237,-1.46,6.405],
      [-3.237,-1.46,8.581],
    ],
    faces: [
      [5,4,3],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [7,0,5],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [11,5,3],
      [5,11,7],
      [1,13,12],
      [12,2,1],
      [0,6,1],
      [13,1,6],
      [14,3,4],
      [3,14,11],
      [14,4,2],
      [14,12,15],
      [12,14,2],
      [15,9,14],
      [9,15,10],
      [11,9,7],
      [9,11,14],
      [6,8,10],
      [12,13,10],
      [10,15,12],
      [6,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.687,-1.063],[-0.466,-3.805]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.63,0.72],[3.82,5.35,0.65],[6.36,7.9,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.54,
    sill: false,
    ledge: 3.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-79-amsterdam",
  name: "Rapenburg 79 (Amsterdam)",
  description: "Rapenburg 79 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004615?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
