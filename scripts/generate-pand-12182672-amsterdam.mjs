// Pand 12182672 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182672",
  origin: [121786.07,486067.85],
  groundHeight: 44.494,
  groundSamplePoints: [[-1.073,4.998],[-1.353,6.01],[-1.371,4.915],[-1.651,5.927]],
  groundNapM: 1.504,
  parts: [
  {
    vertices: [
      [1.615,-3.47,-0.55],
      [0.415,-3.772,-0.55],
      [-1.607,3.45,-0.55],
      [-0.415,3.781,-0.55],
      [1.072,-1.531,-0.55],
      [-0.01,-2.254,-0.55],
      [-0.415,3.781,10.999],
      [-1.607,3.45,11.041],
      [1.072,-1.531,10.88],
      [1.072,-1.531,9.611],
      [-0.01,-2.254,8.204],
      [0.415,-3.772,8.482],
      [-0.01,-2.254,10.913],
      [1.615,-3.47,9.966],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [10,5,1],
      [1,11,10],
      [10,2,5],
      [10,12,7],
      [2,10,7],
      [11,1,0],
      [0,13,11],
      [12,10,9],
      [9,8,12],
      [4,9,0],
      [13,0,9],
      [6,7,8],
      [12,8,7],
      [13,9,10],
      [10,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.615,-3.47],[-0.415,3.781]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.38,0.576],[4.46,6.21,0.576],[7.11,8.86,0.576]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182672-amsterdam",
  name: "Pand 12182672 (Amsterdam)",
  description: "Pand 12182672 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
