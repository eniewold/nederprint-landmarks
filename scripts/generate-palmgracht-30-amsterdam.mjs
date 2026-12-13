// Palmgracht 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176785",
  origin: [120716.16,488406.41],
  groundHeight: 43.471,
  groundSamplePoints: [[3.916,0.202],[3.701,1.141],[4.132,-0.737],[4.94,0.436]],
  groundNapM: 0.481,
  parts: [
  {
    vertices: [
      [-1.55,-2.98,-0.55],
      [-2.898,3.166,-0.55],
      [2.209,1.772,-0.55],
      [3.031,-1.974,-0.55],
      [-0.214,2.433,-0.55],
      [0.948,-2.432,-0.55],
      [0.948,-2.432,11.1],
      [3.031,-1.974,6.916],
      [-1.55,-2.98,6.463],
      [-2.898,3.166,6.776],
      [-0.214,2.433,11.18],
      [2.209,1.772,6.838],
    ],
    faces: [
      [5,2,3],
      [4,5,0],
      [0,1,4],
      [5,4,2],
      [7,5,3],
      [5,7,6],
      [8,0,5],
      [5,6,8],
      [8,1,0],
      [1,8,9],
      [1,9,4],
      [10,4,9],
      [2,11,3],
      [7,3,11],
      [4,10,11],
      [11,2,4],
      [6,10,9],
      [9,8,6],
      [6,7,11],
      [11,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.031,-1.978],[2.17,1.778]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.25,0.72],[5.33,7.27,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.91,
    sill: true,
    ledge: 4.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-30-amsterdam",
  name: "Palmgracht 30 (Amsterdam)",
  description: "Palmgracht 30 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
