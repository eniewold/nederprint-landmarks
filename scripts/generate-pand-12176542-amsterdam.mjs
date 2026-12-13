// Pand 12176542 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176542",
  origin: [120873.45,487762.42],
  groundHeight: 43.781,
  groundSamplePoints: [[2.875,-1.673],[3.599,-0.458],[2.15,-2.889],[3.777,-2.211]],
  groundNapM: 0.791,
  parts: [
  {
    vertices: [
      [-0.278,3.414,-0.55],
      [3.165,1.455,-0.55],
      [0.266,-3.406,-0.55],
      [-3.149,-1.462,-0.55],
      [-0.12,3.324,-0.55],
      [-2.534,-1.812,-0.55],
      [-0.12,3.324,3.167],
      [-0.278,3.414,2.862],
      [3.165,1.455,5.6],
      [-0.12,3.324,5.64],
      [-3.149,-1.462,2.906],
      [-2.534,-1.812,4.093],
      [-2.534,-1.812,5.697],
      [0.266,-3.406,5.663],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [6,9,8],
      [1,4,6],
      [6,8,1],
      [10,3,5],
      [5,11,10],
      [9,6,11],
      [11,12,9],
      [1,8,2],
      [13,2,8],
      [7,0,3],
      [3,10,7],
      [11,5,2],
      [11,13,12],
      [13,11,2],
      [6,10,11],
      [10,6,7],
      [8,9,12],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.266,-3.413],[3.164,1.449]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.94,0.607]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.149,-1.47],[0.266,-3.413]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.97,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176542-amsterdam",
  name: "Pand 12176542 (Amsterdam)",
  description: "Pand 12176542 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
