// Oosteinde 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182312",
  origin: [121937.61,485784.51],
  groundHeight: 44.867,
  groundSamplePoints: [[-8.134,-2.04],[-8.467,-0.642],[-7.801,-3.438],[-9.155,-2.283]],
  groundNapM: 1.877,
  parts: [
  {
    vertices: [
      [-7.487,1.057,-0.55],
      [6.136,4.503,-0.55],
      [7.501,-1.089,-0.55],
      [-6.155,-4.536,-0.55],
      [0.624,-2.824,-0.55],
      [-0.699,2.775,-0.55],
      [-0.699,2.775,14.414],
      [-7.487,1.057,11.701],
      [6.136,4.503,11.906],
      [7.501,-1.089,11.867],
      [-6.155,-4.536,11.682],
      [0.624,-2.824,14.391],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [10,0,3],
      [0,10,7],
      [10,3,4],
      [4,11,10],
      [9,4,2],
      [4,9,11],
      [6,7,11],
      [10,11,7],
      [8,6,9],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.486,1.069],[-6.155,-4.524]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.31,0.614],[5.39,7.85,0.58],[8.75,11.21,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.85,
    sill: true,
    ledge: 4.83,
  },
  {
    line: [[7.501,-1.077],[6.136,4.515]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.36,0.614],[5.44,7.96,0.58],[8.86,11.38,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oosteinde-25-amsterdam",
  name: "Oosteinde 25 (Amsterdam)",
  description: "Oosteinde 25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004725?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
