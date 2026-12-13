// Rozengracht 239 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168914",
  origin: [120151.26,487239.13],
  groundHeight: 44.399,
  groundSamplePoints: [[-2.156,5.912],[-3.433,5.446],[-0.879,6.379],[-2.517,6.899]],
  groundNapM: 1.409,
  parts: [
  {
    vertices: [
      [-4.246,3.698,-0.55],
      [0.863,5.564,-0.55],
      [4.257,-3.725,-0.55],
      [-0.852,-5.591,-0.55],
      [0.863,5.564,14.182],
      [-4.246,3.698,14.213],
      [4.257,-3.725,14.106],
      [-0.852,-5.591,14.137],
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
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.861,5.578],[-4.247,3.711]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.65,4.01,0.588],[4.69,6.94,0.58],[7.84,10.08,0.58],[11.05,13.29,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.15,
    sill: true,
    ledge: 4.41,
  },
  {
    line: [[-0.853,-5.578],[4.256,-3.711]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.87,0.588],[4.95,7.18,0.58],[8.08,10.31,0.58],[11.21,13.44,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-239-amsterdam",
  name: "Rozengracht 239 (Amsterdam)",
  description: "Rozengracht 239 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00378/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
