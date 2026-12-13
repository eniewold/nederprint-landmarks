// Pand 12167584 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167584",
  origin: [121129.96,488650.52],
  groundHeight: 44.326,
  groundSamplePoints: [[-0.262,-3.187],[0.766,-3.272],[-1.291,-3.102],[-0.349,-4.234]],
  groundNapM: 1.336,
  parts: [
  {
    vertices: [
      [-1.892,2.004,-0.55],
      [2.207,1.666,-0.55],
      [1.903,-2.022,-0.55],
      [-2.212,-1.681,-0.55],
      [2.207,1.666,2.521],
      [-1.892,2.004,2.57],
      [1.903,-2.022,2.624],
      [-2.212,-1.681,2.673],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.208,-1.672],[1.906,-2.012]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.211,1.675],[-1.889,2.014]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.906,-2.012],[2.211,1.675]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167584-amsterdam",
  name: "Pand 12167584 (Amsterdam)",
  description: "Pand 12167584 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
