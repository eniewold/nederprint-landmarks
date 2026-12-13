// Pand 12181025 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181025",
  origin: [122418.77,486461.11],
  groundHeight: 44.065,
  groundSamplePoints: [[2.117,0.616],[2.351,-0.185],[1.884,1.417],[3.125,0.91]],
  groundNapM: 1.075,
  parts: [
  {
    vertices: [
      [1.289,-1.35,-0.55],
      [-0.356,-1.829,-0.55],
      [-1.292,1.374,-0.55],
      [0.354,1.854,-0.55],
      [-0.356,-1.829,2.924],
      [1.289,-1.35,2.941],
      [0.354,1.854,3.005],
      [-1.292,1.374,2.988],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.289,-1.364],[0.354,1.84]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.292,1.36],[-0.356,-1.844]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.26,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181025-amsterdam",
  name: "Pand 12181025 (Amsterdam)",
  description: "Pand 12181025 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
