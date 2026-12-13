// Pand 12252353 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252353",
  origin: [123410.24,487001.13],
  groundHeight: 43.727,
  groundSamplePoints: [[-1.816,-1.79],[-1.336,-2.275],[-2.295,-1.305],[-2.562,-2.528]],
  groundNapM: 0.737,
  parts: [
  {
    vertices: [
      [-0.109,1.828,-0.55],
      [1.81,-0.111,-0.55],
      [0.5,-1.407,-0.55],
      [-1.455,0.495,-0.55],
      [-0.109,1.828,2.55],
      [-1.455,0.495,2.534],
      [0.5,-1.407,2.566],
      [1.81,-0.111,2.581],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [5,3,2],
      [2,6,5],
      [6,2,1],
      [1,7,6],
      [0,4,1],
      [7,1,4],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.81,-0.121],[-0.109,1.818]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12252353-amsterdam",
  name: "Pand 12252353 (Amsterdam)",
  description: "Pand 12252353 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
