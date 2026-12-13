// Lindengracht 159 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173726",
  origin: [120687.45,488093.74],
  groundHeight: 43.524,
  groundSamplePoints: [[3.927,0.958],[4.158,0.01],[3.697,1.905],[4.948,1.206]],
  groundNapM: 0.534,
  parts: [
  {
    vertices: [
      [3.076,-1.245,-0.55],
      [-2.149,-2.514,-0.55],
      [-3.071,1.276,-0.55],
      [2.155,2.546,-0.55],
      [-0.442,1.915,-0.55],
      [0.503,-1.87,-0.55],
      [2.155,2.546,6.242],
      [-0.442,1.915,10.657],
      [-2.149,-2.514,6.148],
      [0.503,-1.87,10.719],
      [3.076,-1.245,6.344],
      [-3.071,1.276,6.126],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,10],
      [9,10,7],
      [9,11,8],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.076,-1.256],[2.155,2.534]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.79,0.72],[4.87,6.47,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.11,
    sill: true,
    ledge: 4.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-159-amsterdam",
  name: "Lindengracht 159 (Amsterdam)",
  description: "Lindengracht 159 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
