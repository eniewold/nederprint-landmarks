// Pand 12175709 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175709",
  origin: [121108.13,488625.58],
  groundHeight: 44.405,
  groundSamplePoints: [[-0.211,-2.371],[-1.132,-2.289],[0.711,-2.452],[-0.303,-3.417]],
  groundNapM: 1.415,
  parts: [
  {
    vertices: [
      [-1.754,1.188,-0.55],
      [1.931,0.864,-0.55],
      [1.747,-1.198,-0.55],
      [-1.936,-0.873,-0.55],
      [1.931,0.864,2.574],
      [-1.754,1.188,2.423],
      [1.747,-1.198,2.675],
      [-1.936,-0.873,2.523],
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
    line: [[-1.934,-0.863],[1.751,-1.189]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175709-amsterdam",
  name: "Pand 12175709 (Amsterdam)",
  description: "Pand 12175709 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
