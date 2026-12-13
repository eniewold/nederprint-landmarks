// Pand 12255044 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012255044",
  origin: [121047.2,488065.46],
  groundHeight: 43.005,
  groundSamplePoints: [[2.766,-1.607],[3.506,-0.35],[2.027,-2.864],[3.671,-2.14]],
  groundNapM: 0.015,
  parts: [
  {
    vertices: [
      [-0.154,3.454,-0.55],
      [3.081,1.604,-0.55],
      [0.124,-3.424,-0.55],
      [-3.079,-1.605,-0.55],
      [-2.789,-1.103,-0.55],
      [1.306,2.619,-0.55],
      [-0.606,-3.01,-0.55],
      [1.306,2.619,5.735],
      [-0.154,3.454,4.691],
      [3.081,1.604,4.473],
      [0.124,-3.424,4.353],
      [-3.079,-1.605,4.72],
      [-0.606,-3.01,4.87],
      [-2.789,-1.103,4.632],
      [-2.789,-1.103,4.722],
      [-1.159,-1.534,4.81],
      [-1.159,-1.534,5.647],
      [-2.63,-1.145,4.73],
      [-0.383,-2.652,4.873],
      [-1.132,-1.49,5.648],
    ],
    faces: [
      [5,4,0],
      [6,1,2],
      [4,6,3],
      [6,4,5],
      [1,6,5],
      [0,8,5],
      [7,5,8],
      [5,7,9],
      [9,1,5],
      [1,9,10],
      [10,2,1],
      [11,3,6],
      [6,12,11],
      [10,6,2],
      [6,10,12],
      [13,0,4],
      [0,13,8],
      [13,4,3],
      [13,11,14],
      [11,13,3],
      [15,16,17],
      [14,17,13],
      [16,15,18],
      [9,7,19],
      [12,10,18],
      [19,16,18],
      [9,18,10],
      [9,19,18],
      [8,13,17],
      [19,7,8],
      [17,16,19],
      [19,8,17],
      [17,11,15],
      [17,14,11],
      [18,15,12],
      [12,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.124,-3.436],[3.082,1.591]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.02,0.62]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12255044-amsterdam",
  name: "Pand 12255044 (Amsterdam)",
  description: "Pand 12255044 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
