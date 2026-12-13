// Pand 12179289 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179289",
  origin: [121355.4,486186.67],
  groundHeight: 43.853,
  groundSamplePoints: [[-0.856,-3.757],[-1.9,-3.518],[0.188,-3.997],[-1.09,-4.781]],
  groundNapM: 0.863,
  parts: [
  {
    vertices: [
      [1.534,-2.908,-0.55],
      [-2.643,-1.951,-0.55],
      [-1.527,2.923,-0.55],
      [2.65,1.966,-0.55],
      [1.702,-2.172,-0.55],
      [-2.557,-1.572,-0.55],
      [0.548,2.447,-0.55],
      [-0.33,-1.886,6.579],
      [-0.33,-1.886,3.623],
      [1.702,-2.172,3.791],
      [1.702,-2.172,5.926],
      [1.534,-2.908,3.422],
      [-1.527,2.923,5.362],
      [-2.557,-1.572,3.439],
      [-2.557,-1.572,5.941],
      [-2.643,-1.951,3.249],
      [2.65,1.966,5.328],
      [0.548,2.447,5.99],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [10,8,9],
      [8,10,7],
      [4,9,11],
      [11,0,4],
      [13,2,5],
      [13,14,12],
      [2,13,12],
      [14,13,8],
      [8,7,14],
      [15,5,1],
      [5,15,13],
      [6,17,16],
      [16,3,6],
      [15,1,0],
      [0,11,15],
      [3,16,9],
      [9,4,3],
      [10,9,16],
      [2,12,6],
      [17,6,12],
      [8,13,15],
      [11,9,8],
      [8,15,11],
      [17,7,10],
      [10,16,17],
      [14,7,12],
      [17,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.643,-1.963],[1.534,-2.92]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.96,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.65,1.953],[-1.527,2.91]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.9,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179289-amsterdam",
  name: "Pand 12179289 (Amsterdam)",
  description: "Pand 12179289 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
