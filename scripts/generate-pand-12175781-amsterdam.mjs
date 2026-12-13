// Pand 12175781 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175781",
  origin: [121112.01,488557.14],
  groundHeight: 44.674,
  groundSamplePoints: [[0.278,3.189],[-0.466,3.254],[1.022,3.125],[0.369,4.236]],
  groundNapM: 1.684,
  parts: [
  {
    vertices: [
      [-1.329,1.965,-0.55],
      [1.647,1.708,-0.55],
      [1.329,-1.979,-0.55],
      [-1.652,-1.721,-0.55],
      [1.647,1.708,2.581],
      [-1.329,1.965,2.58],
      [1.329,-1.979,2.898],
      [-1.652,-1.721,2.898],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.65,1.716],[-1.326,1.973]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.331,-1.971],[1.65,1.716]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175781-amsterdam",
  name: "Pand 12175781 (Amsterdam)",
  description: "Pand 12175781 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
