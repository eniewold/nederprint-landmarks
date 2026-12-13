// Molensteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177918",
  origin: [121796.48,487408.63],
  groundHeight: 44.485,
  groundSamplePoints: [[2.451,5.838],[3.356,5.46],[1.546,6.215],[2.855,6.807]],
  groundNapM: 1.495,
  parts: [
  {
    vertices: [
      [-0.232,-5.537,-0.55],
      [-3.681,-3.622,-0.55],
      [0.122,5.352,-0.55],
      [3.742,3.841,-0.55],
      [-3.47,-3.124,-0.55],
      [0.477,5.202,-0.55],
      [-0.232,-5.537,3.059],
      [3.742,3.841,3.105],
      [-3.47,-3.124,2.913],
      [-3.681,-3.622,2.91],
      [0.477,5.202,2.969],
      [0.477,5.202,8.06],
      [0.122,5.352,8.366],
      [-3.47,-3.124,8.268],
    ],
    faces: [
      [4,2,5],
      [4,3,0],
      [0,1,4],
      [3,4,5],
      [3,7,6],
      [6,0,3],
      [9,4,1],
      [4,9,8],
      [9,1,0],
      [0,6,9],
      [5,10,3],
      [7,3,10],
      [2,12,10],
      [10,5,2],
      [11,10,12],
      [10,11,8],
      [13,8,11],
      [8,2,4],
      [8,13,12],
      [2,8,12],
      [6,7,8],
      [8,9,6],
      [10,8,7],
      [13,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.741,3.837],[0.121,5.347]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.31,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "molensteeg-4-amsterdam",
  name: "Molensteeg 4 (Amsterdam)",
  description: "Molensteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003801?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
