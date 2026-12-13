// Pand 12177145 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177145",
  origin: [120927.93,486433.53],
  groundHeight: 44.047,
  groundSamplePoints: [[2.555,2.554],[1.752,3.374],[3.359,1.734],[3.306,3.289]],
  groundNapM: 1.057,
  parts: [
  {
    vertices: [
      [-3.233,0.087,-0.55],
      [-0.016,3.235,-0.55],
      [3.198,-0.046,-0.55],
      [0.077,-3.293,-0.55],
      [-0.016,3.235,2.585],
      [-3.233,0.087,2.615],
      [3.198,-0.046,2.667],
      [0.077,-3.293,2.699],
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
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.198,-0.031],[-0.016,3.25]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.016,3.25],[-3.232,0.101]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.232,0.101],[0.078,-3.279]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.95,0.512]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177145-amsterdam",
  name: "Pand 12177145 (Amsterdam)",
  description: "Pand 12177145 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
