// Dirk van Hasseltssteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180244",
  origin: [121474.13,487657.79],
  groundHeight: 44.751,
  groundSamplePoints: [[0.955,2.847],[1.938,2.516],[-0.029,3.179],[1.29,3.842]],
  groundNapM: 1.761,
  parts: [
  {
    vertices: [
      [-1.444,2.217,-0.55],
      [2.5,0.924,-0.55],
      [1.44,-2.257,-0.55],
      [-2.499,-0.942,-0.55],
      [2.5,0.924,9.704],
      [-1.444,2.217,9.391],
      [1.44,-2.257,9.663],
      [-2.499,-0.942,9.35],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.491,0.905],[-1.444,2.231]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.15,0.58],[7.05,8.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.42,
    sill: true,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "dirk-van-hasseltssteeg-1-amsterdam",
  name: "Dirk van Hasseltssteeg 1 (Amsterdam)",
  description: "Dirk van Hasseltssteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003271?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
