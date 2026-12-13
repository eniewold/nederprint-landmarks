// Pand 12169051 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169051",
  origin: [120748.25,486552.38],
  groundHeight: 43.879,
  groundSamplePoints: [[-2.426,-2.302],[-1.525,-3.28],[-3.327,-1.324],[-3.198,-3.013]],
  groundNapM: 0.889,
  parts: [
  {
    vertices: [
      [-3.235,0.554,-0.55],
      [-0.368,3.324,-0.55],
      [3.24,-0.584,-0.55],
      [0.369,-3.359,-0.55],
      [-1.904,1.84,-0.55],
      [1.712,-2.06,-0.55],
      [-0.368,3.324,2.926],
      [-1.904,1.84,4.949],
      [3.24,-0.584,2.992],
      [-3.235,0.554,3.088],
      [0.369,-3.359,3.125],
      [1.712,-2.06,5.004],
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
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [7,9,11],
      [10,11,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.235,0.569],[0.369,-3.344]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.96,0.577]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.239,-0.569],[-0.369,3.339]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.75,0.576]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169051-amsterdam",
  name: "Pand 12169051 (Amsterdam)",
  description: "Pand 12169051 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
