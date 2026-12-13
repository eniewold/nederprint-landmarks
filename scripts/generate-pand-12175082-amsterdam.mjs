// Pand 12175082 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175082",
  origin: [121091.71,486008.47],
  groundHeight: 44.076,
  groundSamplePoints: [[-0.417,-2.106],[0.394,-2.261],[-1.227,-1.951],[-0.614,-3.137]],
  groundNapM: 1.086,
  parts: [
  {
    vertices: [
      [-1.45,1.09,-0.55],
      [1.793,0.47,-0.55],
      [1.458,-1.095,-0.55],
      [-1.784,-0.474,-0.55],
      [1.793,0.47,2.475],
      [-1.45,1.09,2.494],
      [1.458,-1.095,2.46],
      [-1.784,-0.474,2.479],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.784,-0.47],[1.458,-1.09]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.793,0.475],[-1.449,1.095]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175082-amsterdam",
  name: "Pand 12175082 (Amsterdam)",
  description: "Pand 12175082 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
