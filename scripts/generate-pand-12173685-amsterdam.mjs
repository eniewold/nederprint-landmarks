// Pand 12173685 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173685",
  origin: [120738.6,487819.74],
  groundHeight: 43.401,
  groundSamplePoints: [[-2.971,-1.05],[-3.294,-0.14],[-2.648,-1.961],[-3.961,-1.401]],
  groundNapM: 0.411,
  parts: [
  {
    vertices: [
      [-2.342,1.23,-0.55],
      [1.061,2.435,-0.55],
      [2.352,-1.208,-0.55],
      [-1.051,-2.414,-0.55],
      [-0.538,1.869,-0.55],
      [0.699,-1.793,-0.55],
      [1.061,2.435,6.675],
      [-0.538,1.869,9.584],
      [2.352,-1.208,6.828],
      [-2.342,1.23,6.29],
      [-1.051,-2.414,6.638],
      [0.699,-1.793,9.834],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [8,5,2],
      [5,8,11],
      [10,3,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [9,11,7],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.344,1.222],[-1.053,-2.421]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.87,0.72],[4.95,6.59,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.35,-1.215],[1.06,2.428]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.09,0.72],[5.17,6.94,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173685-amsterdam",
  name: "Pand 12173685 (Amsterdam)",
  description: "Pand 12173685 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
