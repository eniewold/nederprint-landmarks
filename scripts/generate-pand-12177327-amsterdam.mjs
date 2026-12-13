// Pand 12177327 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177327",
  origin: [121032.84,487972.75],
  groundHeight: 43.889,
  groundSamplePoints: [[1.018,1.642],[-2.251,3.499],[4.287,-0.215],[1.537,2.555]],
  groundNapM: 0.899,
  parts: [
  {
    vertices: [
      [-6.787,3.179,-0.55],
      [-6.188,4.194,-0.55],
      [6.889,-3.234,-0.55],
      [6.322,-4.224,-0.55],
      [-4.645,2.008,-0.55],
      [-4.709,1.897,-0.55],
      [-6.188,4.194,2.579],
      [-6.787,3.179,2.768],
      [-4.709,1.897,2.781],
      [-4.645,2.008,2.761],
      [6.322,-4.224,2.757],
      [6.889,-3.234,2.574],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [6,1,0],
      [0,7,6],
      [7,0,5],
      [5,8,7],
      [4,9,5],
      [8,5,9],
      [10,4,3],
      [4,10,9],
      [2,11,3],
      [10,3,11],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.889,-3.246],[-6.187,4.183]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,1.98,0.535]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177327-amsterdam",
  name: "Pand 12177327 (Amsterdam)",
  description: "Pand 12177327 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 7 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
