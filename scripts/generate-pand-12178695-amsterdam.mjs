// Pand 12178695 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178695",
  origin: [121672.38,486236.45],
  groundHeight: 43.912,
  groundSamplePoints: [[-0.887,2.836],[0.308,3.207],[-2.082,2.465],[-1.199,3.839]],
  groundNapM: 0.922,
  parts: [
  {
    vertices: [
      [-2.877,0.805,-0.55],
      [1.904,2.29,-0.55],
      [2.9,-0.816,-0.55],
      [1.342,-1.314,-0.55],
      [-2.005,-2.236,-0.55],
      [1.904,2.29,3.114],
      [-2.877,0.805,2.997],
      [-2.005,-2.236,3.054],
      [1.342,-1.314,3.137],
      [2.9,-0.816,3.175],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [0,6,1],
      [5,1,6],
      [6,0,4],
      [4,7,6],
      [7,4,3],
      [3,8,7],
      [8,3,2],
      [2,9,8],
      [1,5,2],
      [9,2,5],
      [7,8,6],
      [5,6,8],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.903,2.289],[-2.877,0.805]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.35,0.544]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.899,-0.817],[1.903,2.289]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.44,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.006,-2.236],[2.899,-0.817]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.39,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178695-amsterdam",
  name: "Pand 12178695 (Amsterdam)",
  description: "Pand 12178695 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
