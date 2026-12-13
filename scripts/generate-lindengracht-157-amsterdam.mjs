// Lindengracht 157 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173727",
  origin: [120688.37,488089.95],
  groundHeight: 43.597,
  groundSamplePoints: [[3.928,0.958],[4.159,0.01],[3.698,1.905],[4.949,1.206]],
  groundNapM: 0.607,
  parts: [
  {
    vertices: [
      [-3.069,1.276,-0.55],
      [2.156,2.545,-0.55],
      [3.078,-1.245,-0.55],
      [-2.15,-2.514,-0.55],
      [-0.406,1.923,-0.55],
      [0.537,-1.861,-0.55],
      [2.156,2.545,6.197],
      [-0.406,1.923,10.623],
      [-2.15,-2.514,6.029],
      [0.537,-1.861,10.639],
      [3.078,-1.245,6.251],
      [-3.069,1.276,6.054],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [8,3,5],
      [5,9,8],
      [1,6,2],
      [10,2,6],
      [8,0,3],
      [0,8,11],
      [0,11,4],
      [7,4,11],
      [10,5,2],
      [5,10,9],
      [9,11,8],
      [11,9,7],
      [6,7,10],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.077,-1.256],[2.156,2.534]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.77,0.72],[4.85,6.42,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.06,
    sill: true,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-157-amsterdam",
  name: "Lindengracht 157 (Amsterdam)",
  description: "Lindengracht 157 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
