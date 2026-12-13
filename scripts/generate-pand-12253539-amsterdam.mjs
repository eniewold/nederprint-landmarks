// Pand 12253539 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253539",
  origin: [122541.62,486566.02],
  groundHeight: 43.654,
  groundSamplePoints: [[1.48,2.554],[0.346,3.209],[2.615,1.899],[2.005,3.463]],
  groundNapM: 0.664,
  parts: [
  {
    vertices: [
      [-2.699,0.57,-0.55],
      [-1.463,2.709,-0.55],
      [3.074,0.089,-0.55],
      [1.473,-2.683,-0.55],
      [-2.635,-0.309,-0.55],
      [-2.413,0.356,-0.55],
      [1.473,-2.683,2.622],
      [3.074,0.089,2.63],
      [-1.463,2.709,2.627],
      [-2.635,-0.309,2.619],
      [-2.413,0.356,2.621],
      [-2.699,0.57,2.621],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [2,7,6],
      [6,3,2],
      [1,8,2],
      [7,2,8],
      [9,4,3],
      [3,6,9],
      [9,5,4],
      [5,9,10],
      [11,0,5],
      [5,10,11],
      [11,1,0],
      [1,11,8],
      [6,7,10],
      [10,9,6],
      [8,11,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.074,0.075],[-1.464,2.695]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.95,0.569]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.064,-0.076],[1.473,-2.697]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.94,0.569]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.464,2.695],[-3.064,-0.076]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.473,-2.697],[3.074,0.075]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12253539-amsterdam",
  name: "Pand 12253539 (Amsterdam)",
  description: "Pand 12253539 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
