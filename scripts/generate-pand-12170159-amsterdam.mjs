// Pand 12170159 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170159",
  origin: [120526.72,487455.08],
  groundHeight: 43.546,
  groundSamplePoints: [[3.184,1.183],[3.525,0.264],[2.844,2.101],[4.169,1.548]],
  groundNapM: 0.556,
  parts: [
  {
    vertices: [
      [2.602,-1.132,-0.55],
      [-1.234,-2.556,-0.55],
      [-2.597,1.128,-0.55],
      [1.242,2.541,-0.55],
      [1.767,1.124,-0.55],
      [-1.841,1.406,-0.55],
      [-1.841,1.406,3.042],
      [-2.597,1.128,3.088],
      [1.242,2.541,11.823],
      [-1.841,1.406,11.821],
      [-1.725,0.16,3.04],
      [-1.725,0.16,11.676],
      [0.376,-0.102,2.915],
      [0.376,-0.102,11.56],
      [-1.234,-2.556,3.019],
      [2.602,-1.132,2.786],
      [1.767,1.124,11.642],
      [1.767,1.124,2.828],
    ],
    faces: [
      [4,0,1],
      [1,2,5],
      [5,3,4],
      [4,1,5],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [11,6,10],
      [6,11,9],
      [13,10,12],
      [10,13,11],
      [14,2,1],
      [2,14,7],
      [15,1,0],
      [1,15,14],
      [3,8,17],
      [17,4,3],
      [16,17,8],
      [16,12,17],
      [12,16,13],
      [4,17,15],
      [15,0,4],
      [9,11,13],
      [16,8,13],
      [9,13,8],
      [10,6,7],
      [15,17,12],
      [10,7,14],
      [15,12,14],
      [10,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.599,-1.123],[1.238,2.551]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.237,-2.546],[2.599,-1.123]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.17,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170159-amsterdam",
  name: "Pand 12170159 (Amsterdam)",
  description: "Pand 12170159 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
