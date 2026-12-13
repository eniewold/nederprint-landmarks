// Pand 12178345 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178345",
  origin: [121689.22,485806.72],
  groundHeight: 43.68,
  groundSamplePoints: [[1.028,-4.091],[-0.311,-4.438],[2.367,-3.744],[1.291,-5.107]],
  groundNapM: 0.69,
  parts: [
  {
    vertices: [
      [-3.371,2.085,-0.55],
      [1.994,3.476,-0.55],
      [3.368,-2.101,-0.55],
      [-1.989,-3.489,-0.55],
      [1.994,3.476,2.785],
      [-3.371,2.085,2.9],
      [3.368,-2.101,2.686],
      [-1.989,-3.489,2.801],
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
    line: [[-1.989,-3.478],[3.367,-2.09]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.04,0.596]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.367,-2.09],[1.993,3.487]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.04,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.371,2.097],[-1.989,-3.478]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.13,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178345-amsterdam",
  name: "Pand 12178345 (Amsterdam)",
  description: "Pand 12178345 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
