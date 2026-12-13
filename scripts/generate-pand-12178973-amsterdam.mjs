// Pand 12178973 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178973",
  origin: [121661.48,486382.64],
  groundHeight: 43.88,
  groundSamplePoints: [[0.501,-2.562],[-0.291,-2.718],[1.293,-2.407],[0.703,-3.593]],
  groundNapM: 0.89,
  parts: [
  {
    vertices: [
      [-1.842,0.918,-0.55],
      [1.358,1.567,-0.55],
      [1.828,-0.927,-0.55],
      [-1.342,-1.548,-0.55],
      [1.358,1.567,3.112],
      [-1.842,0.918,3.188],
      [1.828,-0.927,3.02],
      [-1.342,-1.548,3.095],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.343,-1.548],[1.826,-0.927]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.38,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178973-amsterdam",
  name: "Pand 12178973 (Amsterdam)",
  description: "Pand 12178973 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
