// Pand 12175863 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175863",
  origin: [121121.5,488556.35],
  groundHeight: 44.641,
  groundSamplePoints: [[0.275,3.185],[1.207,3.103],[-0.657,3.267],[0.367,4.231]],
  groundNapM: 1.651,
  parts: [
  {
    vertices: [
      [1.694,-2.018,-0.55],
      [-2.033,-1.691,-0.55],
      [-1.71,1.996,-0.55],
      [2.018,1.667,-0.55],
      [-2.033,-1.691,2.699],
      [1.694,-2.018,2.57],
      [2.018,1.667,2.557],
      [-1.71,1.996,2.686],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.021,1.676],[-1.707,2.004]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.91,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.697,-2.01],[2.021,1.676]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.03,-1.682],[1.697,-2.01]],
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
];

await canalBuilding(survey, facades, {
  slug: "pand-12175863-amsterdam",
  name: "Pand 12175863 (Amsterdam)",
  description: "Pand 12175863 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
