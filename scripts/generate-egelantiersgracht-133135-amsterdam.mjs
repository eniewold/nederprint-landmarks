// Egelantiersgracht 133–135 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169967",
  origin: [120474.42,487634.23],
  groundHeight: 43.482,
  groundSamplePoints: [[3.749,1.33],[4.367,-0.467],[3.131,3.127],[4.742,1.672]],
  groundNapM: 0.492,
  parts: [
  {
    vertices: [
      [-3.763,2.638,-0.55],
      [1.239,4.474,-0.55],
      [3.712,-2.712,-0.55],
      [-1.143,-4.494,-0.55],
      [-0.959,3.668,-0.55],
      [1.753,-3.432,-0.55],
      [1.239,4.474,6.934],
      [-0.959,3.668,10.866],
      [3.712,-2.712,7.453],
      [-1.143,-4.494,5.932],
      [1.753,-3.432,10.958],
      [-3.763,2.638,6.0],
    ],
    faces: [
      [4,1,2],
      [4,5,3],
      [3,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [9,3,5],
      [5,10,9],
      [9,0,3],
      [0,9,11],
      [8,5,2],
      [5,8,10],
      [0,11,4],
      [7,4,11],
      [6,7,8],
      [10,8,7],
      [10,11,9],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.709,-2.703],[1.236,4.485]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.24,0.58],[5.32,7.24,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.88,
    sill: true,
    ledge: 4.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-133135-amsterdam",
  name: "Egelantiersgracht 133–135 (Amsterdam)",
  description: "Egelantiersgracht 133–135 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002803?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
