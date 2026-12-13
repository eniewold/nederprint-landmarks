// Westeinde 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178269",
  origin: [121721.47,485741.64],
  groundHeight: 44.931,
  groundSamplePoints: [[8.256,2.208],[8.837,0.213],[7.676,4.203],[9.264,2.502]],
  groundNapM: 1.941,
  parts: [
  {
    vertices: [
      [-8.129,2.091,-0.55],
      [5.991,5.86,-0.55],
      [8.044,-2.022,-0.55],
      [8.121,-2.171,-0.55],
      [-6.001,-5.85,-0.55],
      [-0.682,4.079,-0.55],
      [1.326,-3.941,-0.55],
      [8.121,-2.171,11.992],
      [8.044,-2.022,12.002],
      [5.991,5.86,11.945],
      [-8.129,2.091,11.962],
      [-6.001,-5.85,12.083],
      [1.326,-3.941,14.209],
      [-0.682,4.079,14.126],
    ],
    faces: [
      [5,1,2],
      [2,3,6],
      [6,4,0],
      [6,5,2],
      [5,6,0],
      [2,8,7],
      [7,3,2],
      [1,9,2],
      [8,2,9],
      [10,0,4],
      [4,11,10],
      [11,4,6],
      [6,12,11],
      [0,10,5],
      [13,5,10],
      [7,6,3],
      [6,7,12],
      [5,13,9],
      [9,1,5],
      [10,11,12],
      [12,13,10],
      [12,7,8],
      [9,13,8],
      [12,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.121,-2.159],[5.991,5.872]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,4.38,0.62],[5.46,8.0,0.58],[8.9,11.44,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.08,
    sill: true,
    ledge: 4.9,
  },
  {
    line: [[-8.13,2.103],[-6.002,-5.839]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.24,0.616],[4.32,6.1,0.58],[7.0,8.78,0.58],[9.68,11.45,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westeinde-24-amsterdam",
  name: "Westeinde 24 (Amsterdam)",
  description: "Westeinde 24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004847?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
