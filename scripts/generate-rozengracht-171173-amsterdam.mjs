// Rozengracht 171–173 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174287",
  origin: [120317.12,487284.02],
  groundHeight: 43.477,
  groundSamplePoints: [[3.676,1.426],[4.504,-0.783],[2.847,3.636],[4.659,1.795]],
  groundNapM: 0.487,
  parts: [
  {
    vertices: [
      [-4.06,3.449,-0.55],
      [0.757,5.358,-0.55],
      [4.07,-3.479,-0.55],
      [-0.747,-5.388,-0.55],
      [-1.548,4.444,-0.55],
      [1.717,-4.412,-0.55],
      [0.757,5.358,7.349],
      [-1.548,4.444,11.155],
      [4.07,-3.479,7.32],
      [-4.06,3.449,6.847],
      [-0.747,-5.388,6.982],
      [1.717,-4.412,11.206],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [8,5,2],
      [5,8,11],
      [10,3,5],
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
    line: [[4.068,-3.466],[0.755,5.371]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.48,0.561],[3.67,5.06,0.561],[6.07,7.45,0.561]],
    depth: 0.41,
    arch: 0,
    crown: 8.09,
    sill: false,
    ledge: 3.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-171173-amsterdam",
  name: "Rozengracht 171–173 (Amsterdam)",
  description: "Rozengracht 171–173 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
