// Pand 12169408 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169408",
  origin: [120551.53,486969.75],
  groundHeight: 43.471,
  groundSamplePoints: [[2.772,1.471],[2.257,2.443],[3.286,0.499],[3.699,1.962]],
  groundNapM: 0.481,
  parts: [
  {
    vertices: [
      [-0.547,-2.788,-0.55],
      [-2.607,1.101,-0.55],
      [0.549,2.771,-0.55],
      [2.608,-1.118,-0.55],
      [-0.547,-2.788,2.739],
      [2.608,-1.118,2.417],
      [0.549,2.771,2.675],
      [-2.607,1.101,2.997],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,6],
      [6,2,1],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.608,-1.105],[0.549,2.783]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.547,-2.776],[2.608,-1.105]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.549,2.783],[-2.607,1.112]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169408-amsterdam",
  name: "Pand 12169408 (Amsterdam)",
  description: "Pand 12169408 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
