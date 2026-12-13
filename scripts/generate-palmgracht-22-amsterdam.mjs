// Palmgracht 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176795",
  origin: [120731.93,488393.49],
  groundHeight: 43.342,
  groundSamplePoints: [[-3.489,-0.774],[-3.761,0.459],[-3.217,-2.007],[-4.514,-1.0]],
  groundNapM: 0.352,
  parts: [
  {
    vertices: [
      [2.725,-1.986,-0.55],
      [-1.625,-2.946,-0.55],
      [-2.713,1.985,-0.55],
      [1.637,2.943,-0.55],
      [-0.771,2.413,-0.55],
      [0.259,-2.531,-0.55],
      [1.637,2.943,6.537],
      [-0.771,2.413,10.574],
      [2.725,-1.986,6.451],
      [-2.713,1.985,6.757],
      [-1.625,-2.946,6.881],
      [0.259,-2.531,10.585],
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
    line: [[-2.714,1.982],[-1.627,-2.949]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.17,0.549],[5.25,7.12,0.549]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.76,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-22-amsterdam",
  name: "Palmgracht 22 (Amsterdam)",
  description: "Palmgracht 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
