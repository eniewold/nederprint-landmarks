// Pand 12176240 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176240",
  origin: [121069.23,486511.31],
  groundHeight: 43.577,
  groundSamplePoints: [[2.33,2.457],[1.017,3.692],[3.642,1.221],[3.049,3.221]],
  groundNapM: 0.587,
  parts: [
  {
    vertices: [
      [4.03,-1.011,-0.55],
      [1.211,-3.954,-0.55],
      [-4.013,0.964,-0.55],
      [-1.221,3.93,-0.55],
      [1.211,-3.954,3.481],
      [4.03,-1.011,3.394],
      [-1.221,3.93,3.479],
      [-4.013,0.964,3.566],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.03,-0.997],[-1.221,3.944]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.74,0.555]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.211,-3.939],[4.03,-0.997]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.74,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176240-amsterdam",
  name: "Pand 12176240 (Amsterdam)",
  description: "Pand 12176240 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
