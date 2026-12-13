// Prinsengracht 395 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174885",
  origin: [120694.36,487184.51],
  groundHeight: 43.386,
  groundSamplePoints: [[0.278,3.784],[1.183,3.718],[-0.627,3.85],[0.355,4.831]],
  groundNapM: 0.396,
  parts: [
  {
    vertices: [
      [-1.931,-2.324,-0.55],
      [-1.628,2.585,-0.55],
      [1.991,2.32,-0.55],
      [1.73,-0.77,-0.55],
      [1.62,-2.542,-0.55],
      [0.048,2.462,-0.55],
      [-0.35,-2.421,-0.55],
      [-1.628,2.585,8.812],
      [-1.931,-2.324,8.902],
      [-0.35,-2.421,11.667],
      [0.048,2.462,11.746],
      [1.62,-2.542,8.349],
      [1.73,-0.77,8.437],
      [1.991,2.32,8.471],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [3,4,6],
      [1,6,0],
      [5,3,6],
      [7,1,0],
      [0,8,7],
      [8,0,6],
      [6,9,8],
      [1,7,5],
      [10,5,7],
      [11,6,4],
      [6,11,9],
      [2,13,12],
      [12,3,2],
      [3,12,11],
      [11,4,3],
      [5,10,13],
      [13,2,5],
      [10,7,8],
      [8,9,10],
      [9,11,12],
      [13,10,12],
      [9,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.989,2.305],[-1.63,2.57]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.46,0.72],[4.54,6.34,0.58],[7.24,9.03,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.67,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-395-amsterdam",
  name: "Prinsengracht 395 (Amsterdam)",
  description: "Prinsengracht 395 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
