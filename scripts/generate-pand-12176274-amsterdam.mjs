// Pand 12176274 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176274",
  origin: [121147.68,487728.19],
  groundHeight: 43.665,
  groundSamplePoints: [[-1.712,0.984],[-1.059,2.094],[-2.364,-0.127],[-2.617,1.515]],
  groundNapM: 0.675,
  parts: [
  {
    vertices: [
      [-1.851,-1.937,-0.55],
      [0.077,1.26,-0.55],
      [0.759,2.507,-0.55],
      [1.863,1.9,-0.55],
      [-0.824,-2.555,-0.55],
      [0.077,1.26,3.486],
      [-1.851,-1.937,5.365],
      [-0.824,-2.555,7.267],
      [0.759,2.507,2.678],
      [1.863,1.9,4.648],
    ],
    faces: [
      [1,2,3],
      [1,4,0],
      [4,1,3],
      [5,1,0],
      [0,6,5],
      [6,0,4],
      [4,7,6],
      [8,2,1],
      [1,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [7,4,9],
      [5,6,9],
      [9,8,5],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.757,2.521],[-1.852,-1.921]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.35,0.56]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.825,-2.54],[1.862,1.916]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.07,0.565]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176274-amsterdam",
  name: "Pand 12176274 (Amsterdam)",
  description: "Pand 12176274 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
