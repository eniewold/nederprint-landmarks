// Pand 12175090 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175090",
  origin: [121079.59,486010.79],
  groundHeight: 44.028,
  groundSamplePoints: [[-0.418,-2.108],[-1.284,-1.943],[0.448,-2.273],[-0.615,-3.139]],
  groundNapM: 1.038,
  parts: [
  {
    vertices: [
      [-1.561,1.109,-0.55],
      [1.902,0.448,-0.55],
      [1.566,-1.118,-0.55],
      [-1.896,-0.455,-0.55],
      [1.902,0.448,2.507],
      [-1.561,1.109,2.502],
      [1.566,-1.118,2.518],
      [-1.896,-0.455,2.513],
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
    line: [[-1.896,-0.451],[1.567,-1.113]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.902,0.452],[-1.561,1.114]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175090-amsterdam",
  name: "Pand 12175090 (Amsterdam)",
  description: "Pand 12175090 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
