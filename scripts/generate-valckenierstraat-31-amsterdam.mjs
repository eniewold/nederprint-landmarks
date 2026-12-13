// Valckenierstraat 31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170307",
  origin: [122478.58,486145.93],
  groundHeight: 43.405,
  groundSamplePoints: [[2.292,3.003],[1.967,4.001],[2.054,2.925],[1.729,3.924]],
  groundNapM: 0.415,
  parts: [
  {
    vertices: [
      [1.433,6.439,-0.55],
      [1.782,5.364,-0.55],
      [0.831,5.055,-0.55],
      [4.06,-4.862,-0.55],
      [-0.526,-6.354,-0.55],
      [-4.106,4.64,-0.55],
      [1.782,5.364,10.95],
      [1.433,6.439,10.945],
      [0.831,5.055,11.595],
      [-4.106,4.64,14.699],
      [4.06,-4.862,11.643],
      [-0.526,-6.354,14.752],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [5,0,2],
      [2,4,5],
      [0,7,1],
      [6,1,7],
      [6,2,1],
      [2,6,8],
      [5,9,7],
      [7,0,5],
      [2,8,3],
      [10,3,8],
      [9,5,4],
      [4,11,9],
      [10,4,3],
      [4,10,11],
      [6,7,8],
      [11,10,8],
      [9,8,7],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.063,-4.864],[0.835,5.052]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.79,0.606],[3.98,5.74,0.606],[6.75,8.5,0.606],[9.51,11.26,0.606]],
    depth: 0.41,
    arch: 0,
    crown: 11.9,
    sill: false,
    ledge: 3.31,
  },
  {
    line: [[-0.523,-6.357],[4.063,-4.864]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.88,0.523],[4.07,5.9,0.523],[6.91,8.75,0.523],[9.76,11.6,0.523]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-31-amsterdam",
  name: "Valckenierstraat 31 (Amsterdam)",
  description: "Valckenierstraat 31 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
