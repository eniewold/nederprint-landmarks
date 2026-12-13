// Pand 12175779 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175779",
  origin: [121128.46,488561.7],
  groundHeight: 44.635,
  groundSamplePoints: [[-3.192,0.26],[-3.108,1.288],[-3.275,-0.769],[-4.238,0.345]],
  groundNapM: 1.645,
  parts: [
  {
    vertices: [
      [1.673,-2.214,-0.55],
      [-2.016,-1.914,-0.55],
      [-1.682,2.199,-0.55],
      [2.004,1.89,-0.55],
      [-0.747,2.12,-0.55],
      [-0.679,-2.023,-0.55],
      [2.004,1.89,2.442],
      [-0.747,2.12,2.84],
      [-1.682,2.199,2.34],
      [-2.016,-1.914,2.129],
      [1.673,-2.214,2.503],
      [-0.679,-2.023,2.843],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,11],
      [11,10,6],
      [7,8,9],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.679,2.207],[-2.013,-1.906]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.013,-1.906],[1.675,-2.205]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.89,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.675,-2.205],[2.008,1.899]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175779-amsterdam",
  name: "Pand 12175779 (Amsterdam)",
  description: "Pand 12175779 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
