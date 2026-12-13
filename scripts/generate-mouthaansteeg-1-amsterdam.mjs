// Mouthaansteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176508",
  origin: [120908.19,488444.93],
  groundHeight: 43.595,
  groundSamplePoints: [[-1.936,-2.137],[-2.707,-1.436],[-1.165,-2.838],[-2.643,-2.914]],
  groundNapM: 0.605,
  parts: [
  {
    vertices: [
      [0.514,-2.536,-0.55],
      [-2.571,0.268,-0.55],
      [-2.489,0.359,-0.55],
      [-2.296,0.574,-0.55],
      [-0.509,2.58,-0.55],
      [2.59,-0.322,-0.55],
      [-2.571,0.268,7.109],
      [0.514,-2.536,7.142],
      [-2.489,0.359,7.11],
      [2.59,-0.322,7.148],
      [-0.509,2.58,7.115],
      [-2.296,0.574,7.11],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [3,0,2],
      [0,3,5],
      [6,1,0],
      [0,7,6],
      [6,2,1],
      [2,6,8],
      [4,10,5],
      [9,5,10],
      [5,9,7],
      [7,0,5],
      [2,11,3],
      [11,2,8],
      [11,4,3],
      [4,11,10],
      [7,9,11],
      [8,6,7],
      [10,11,9],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.509,2.577],[-2.57,0.264]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.77,0.72],[4.85,6.43,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.07,
    sill: true,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "mouthaansteeg-1-amsterdam",
  name: "Mouthaansteeg 1 (Amsterdam)",
  description: "Mouthaansteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003820?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
