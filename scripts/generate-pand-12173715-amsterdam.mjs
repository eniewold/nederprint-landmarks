// Pand 12173715 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173715",
  origin: [120708.59,488109.53],
  groundHeight: 43.575,
  groundSamplePoints: [[-0.549,2.359],[0.542,2.615],[-1.639,2.104],[-0.788,3.382]],
  groundNapM: 0.585,
  parts: [
  {
    vertices: [
      [-2.421,0.546,-0.55],
      [1.941,1.568,-0.55],
      [2.429,-0.516,-0.55],
      [-1.933,-1.538,-0.55],
      [1.941,1.568,2.027],
      [-2.421,0.546,1.37],
      [2.429,-0.516,3.11],
      [-1.933,-1.538,3.082],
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
    line: [[-1.934,-1.549],[2.428,-0.527]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173715-amsterdam",
  name: "Pand 12173715 (Amsterdam)",
  description: "Pand 12173715 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
