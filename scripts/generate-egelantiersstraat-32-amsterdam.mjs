// Egelantiersstraat 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173691",
  origin: [120746.68,487826.6],
  groundHeight: 43.338,
  groundSamplePoints: [[-3.837,-1.51],[-4.194,-0.603],[-3.48,-2.418],[-4.814,-1.895]],
  groundNapM: 0.348,
  parts: [
  {
    vertices: [
      [3.3,-0.793,-0.55],
      [-1.866,-2.823,-0.55],
      [-3.292,0.806,-0.55],
      [1.872,2.837,-0.55],
      [-0.871,1.758,-0.55],
      [0.545,-1.876,-0.55],
      [1.872,2.837,6.148],
      [-0.871,1.758,10.351],
      [3.3,-0.793,6.142],
      [-3.292,0.806,6.622],
      [-1.866,-2.823,6.651],
      [0.545,-1.876,10.362],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [2,9,4],
      [7,4,9],
      [9,2,1],
      [1,10,9],
      [8,5,0],
      [5,8,11],
      [10,1,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [9,11,7],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.294,0.798],[-1.867,-2.831]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.94,0.72],[5.02,6.7,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.34,
    sill: true,
    ledge: 4.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-32-amsterdam",
  name: "Egelantiersstraat 32 (Amsterdam)",
  description: "Egelantiersstraat 32 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
