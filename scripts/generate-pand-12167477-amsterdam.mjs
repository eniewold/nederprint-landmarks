// Pand 12167477 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167477",
  origin: [121351.54,486188.51],
  groundHeight: 43.842,
  groundSamplePoints: [[-0.652,-2.833],[0.341,-3.06],[-1.645,-2.605],[-0.886,-3.856]],
  groundNapM: 0.852,
  parts: [
  {
    vertices: [
      [-1.641,1.992,-0.55],
      [2.333,1.083,-0.55],
      [1.635,-1.96,-0.55],
      [-2.337,-1.049,-0.55],
      [2.333,1.083,3.195],
      [-1.641,1.992,3.331],
      [1.635,-1.96,3.226],
      [-2.337,-1.049,3.363],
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
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.337,-1.062],[1.636,-1.972]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.333,1.07],[-1.64,1.98]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.55,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167477-amsterdam",
  name: "Pand 12167477 (Amsterdam)",
  description: "Pand 12167477 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
