// Pand 12179157 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179157",
  origin: [121427.78,486055.41],
  groundHeight: 43.79,
  groundSamplePoints: [[-0.679,-3.134],[-1.968,-2.837],[0.61,-3.431],[-0.915,-4.157]],
  groundNapM: 0.8,
  parts: [
  {
    vertices: [
      [-2.118,2.417,-0.55],
      [2.922,1.256,-0.55],
      [2.627,-0.028,-0.55],
      [2.202,-2.399,-0.55],
      [-2.954,-1.21,-0.55],
      [2.922,1.256,3.071],
      [-2.118,2.417,2.997],
      [2.627,-0.028,3.081],
      [-2.954,-1.21,3.023],
      [2.202,-2.399,3.099],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [0,6,1],
      [5,1,6],
      [1,5,2],
      [7,2,5],
      [6,0,4],
      [4,8,6],
      [8,4,3],
      [3,9,8],
      [2,7,3],
      [9,3,7],
      [6,8,7],
      [7,5,6],
      [9,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.954,-1.224],[2.203,-2.413]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.36,0.574]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.923,1.243],[-2.118,2.404]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.34,0.562]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179157-amsterdam",
  name: "Pand 12179157 (Amsterdam)",
  description: "Pand 12179157 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
