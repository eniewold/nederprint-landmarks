// Pand 12180759 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180759",
  origin: [123485.2,487406.48],
  groundHeight: 43.728,
  groundSamplePoints: [[-1.952,1.947],[-7.335,-3.454],[3.431,7.347],[-2.696,2.688]],
  groundNapM: 0.738,
  parts: [
  {
    vertices: [
      [-11.286,-10.271,-0.55],
      [-11.141,-10.127,-0.55],
      [-11.586,-9.62,-0.55],
      [9.77,11.803,-0.55],
      [11.754,9.826,-0.55],
      [-9.78,-11.774,-0.55],
      [-6.702,-8.687,-0.55],
      [-8.511,-6.536,-0.55],
      [-8.239,-10.229,-0.55],
      [-10.23,-8.26,-0.55],
      [-9.78,-11.774,8.884],
      [-8.239,-10.229,10.515],
      [-11.286,-10.271,8.857],
      [11.754,9.826,4.3],
      [9.77,11.803,2.901],
      [-11.141,-10.127,9.011],
      [-11.586,-9.62,9.035],
      [-10.23,-8.26,10.47],
      [-8.511,-6.536,2.889],
      [-6.702,-8.687,4.287],
      [-6.702,-8.687,8.878],
      [-8.511,-6.536,8.639],
    ],
    faces: [
      [1,5,0],
      [1,2,9],
      [7,3,4],
      [5,1,8],
      [6,9,7],
      [7,4,6],
      [9,8,1],
      [8,9,6],
      [8,11,10],
      [10,5,8],
      [12,0,5],
      [5,10,12],
      [3,14,4],
      [13,4,14],
      [0,12,1],
      [15,1,12],
      [15,2,1],
      [2,15,16],
      [16,9,2],
      [9,16,17],
      [18,3,7],
      [3,18,14],
      [19,20,11],
      [8,6,19],
      [19,11,8],
      [18,21,19],
      [20,19,21],
      [4,13,19],
      [19,6,4],
      [18,7,9],
      [18,17,21],
      [17,18,9],
      [12,10,15],
      [17,16,15],
      [11,15,10],
      [11,17,15],
      [14,18,13],
      [19,13,18],
      [11,20,17],
      [21,17,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.77,11.794],[-11.762,-9.807]],
    margin: 0.44,
    bays: 14,
    entrance: 0,
    storeys: [[0.53,2.48,0.556]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180759-amsterdam",
  name: "Pand 12180759 (Amsterdam)",
  description: "Pand 12180759 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 14 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
