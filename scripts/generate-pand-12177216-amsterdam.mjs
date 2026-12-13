// Pand 12177216 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177216",
  origin: [121002.01,487711.34],
  groundHeight: 43.728,
  groundSamplePoints: [[-2.991,1.716],[-0.881,5.404],[-5.1,-1.973],[-3.902,2.237]],
  groundNapM: 0.738,
  parts: [
  {
    vertices: [
      [2.794,8.204,-0.55],
      [6.046,6.344,-0.55],
      [-2.391,-8.409,-0.55],
      [-5.735,-6.498,-0.55],
      [-2.004,-7.731,-0.55],
      [-5.206,-5.586,-0.55],
      [-2.391,-8.409,5.751],
      [-2.004,-7.731,3.082],
      [-2.004,-7.731,5.745],
      [-5.735,-6.498,5.696],
      [6.046,6.344,3.044],
      [-5.206,-5.586,5.689],
      [-5.206,-5.586,2.935],
      [2.794,8.204,2.902],
    ],
    faces: [
      [4,2,3],
      [1,5,0],
      [5,1,4],
      [5,4,3],
      [7,8,6],
      [2,4,7],
      [7,6,2],
      [9,3,2],
      [2,6,9],
      [1,10,4],
      [7,4,10],
      [12,5,3],
      [12,9,11],
      [9,12,3],
      [13,0,5],
      [5,12,13],
      [12,11,7],
      [8,7,11],
      [0,13,1],
      [10,1,13],
      [9,6,8],
      [8,11,9],
      [12,7,10],
      [10,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.4,8.422],[-6.038,-6.331]],
    margin: 0.44,
    bays: 8,
    entrance: 0,
    storeys: [[0.53,2.23,0.533]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.392,-8.416],[6.045,6.337]],
    margin: 0.44,
    bays: 8,
    entrance: -1,
    storeys: [[0.53,2.36,0.533]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.045,6.337],[2.4,8.422]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.24,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177216-amsterdam",
  name: "Pand 12177216 (Amsterdam)",
  description: "Pand 12177216 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 8 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
