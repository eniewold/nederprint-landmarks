// Funenpark 700 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253664",
  origin: [123716.92,486778.75],
  groundHeight: 44.208,
  groundSamplePoints: [[3.153,-3.212],[4.279,-2.108],[2.026,-4.316],[3.888,-3.962]],
  groundNapM: 1.218,
  parts: [
  {
    vertices: [
      [0.052,4.469,-0.55],
      [4.461,-0.031,-0.55],
      [-0.045,-4.446,-0.55],
      [-4.455,0.053,-0.55],
      [-1.281,3.163,-0.55],
      [3.181,-1.286,-0.55],
      [3.181,-1.286,3.428],
      [3.181,-1.286,2.806],
      [4.461,-0.031,4.224],
      [-0.045,-4.446,2.763],
      [-1.281,3.163,3.392],
      [-1.281,3.163,2.781],
      [-4.455,0.053,2.739],
      [0.052,4.469,4.221],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,5,1],
      [7,8,6],
      [8,7,1],
      [9,2,5],
      [5,7,9],
      [10,11,7],
      [7,6,10],
      [12,3,2],
      [2,9,12],
      [3,12,4],
      [11,4,12],
      [0,13,1],
      [8,1,13],
      [11,10,13],
      [0,4,11],
      [11,13,0],
      [9,7,11],
      [11,12,9],
      [6,8,13],
      [13,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.045,-4.456],[4.461,-0.04]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.09,0.654]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.455,0.043],[-0.045,-4.456]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.07,0.653]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.461,-0.04],[0.052,4.46]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.43,0.653]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "funenpark-700-amsterdam",
  name: "Funenpark 700 (Amsterdam)",
  description: "Funenpark 700 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000000896?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
