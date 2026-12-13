// Pand 12175091 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175091",
  origin: [121097.31,486007.4],
  groundHeight: 44.057,
  groundSamplePoints: [[-0.417,-2.106],[0.394,-2.261],[-1.227,-1.951],[-0.614,-3.137]],
  groundNapM: 1.067,
  parts: [
  {
    vertices: [
      [1.794,0.489,-0.55],
      [1.459,-1.076,-0.55],
      [-1.784,-0.456,-0.55],
      [-1.448,1.107,-0.55],
      [1.459,-1.076,2.51],
      [1.794,0.489,2.504],
      [-1.448,1.107,2.492],
      [-1.784,-0.456,2.498],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-1.784,-0.47],[1.458,-1.09]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.82,0.72]],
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
    storeys: [[0.53,1.82,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175091-amsterdam",
  name: "Pand 12175091 (Amsterdam)",
  description: "Pand 12175091 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
