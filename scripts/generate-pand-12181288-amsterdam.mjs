// Pand 12181288 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181288",
  origin: [122416.05,487220.55],
  groundHeight: 44.98,
  groundSamplePoints: [[1.415,2.475],[4.07,0.943],[-1.24,4.007],[1.939,3.385]],
  groundNapM: 1.99,
  parts: [
  {
    vertices: [
      [-6.052,1.746,-0.55],
      [-4.569,4.355,-0.55],
      [6.051,-1.772,-0.55],
      [4.594,-4.396,-0.55],
      [4.331,-4.244,-0.55],
      [5.701,-1.571,-0.55],
      [0.727,-2.165,-0.55],
      [2.044,0.539,-0.55],
      [-6.052,1.746,3.142],
      [0.727,-2.165,2.735],
      [0.727,-2.165,3.441],
      [1.062,-1.691,2.704],
      [1.062,-1.691,3.371],
      [2.044,0.539,2.607],
      [2.044,0.539,3.056],
      [-4.569,4.355,2.764],
      [4.594,-4.396,17.092],
      [6.051,-1.772,17.062],
      [4.331,-4.244,2.474],
      [4.331,-4.244,17.137],
      [5.701,-1.571,17.121],
      [5.701,-1.571,2.343],
    ],
    faces: [
      [7,0,1],
      [4,2,3],
      [0,7,6],
      [2,4,5],
      [5,6,7],
      [6,5,4],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [11,12,9],
      [10,9,12],
      [13,14,11],
      [12,11,14],
      [15,1,0],
      [0,8,15],
      [1,15,13],
      [13,7,1],
      [14,13,15],
      [2,17,3],
      [16,3,17],
      [18,6,4],
      [6,18,9],
      [18,4,3],
      [18,16,19],
      [16,18,3],
      [20,21,18],
      [18,19,20],
      [7,13,21],
      [21,5,7],
      [21,20,17],
      [2,5,21],
      [21,17,2],
      [10,12,8],
      [15,8,14],
      [12,14,8],
      [9,18,11],
      [21,13,11],
      [21,11,18],
      [19,16,17],
      [17,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.05,-1.758],[-4.57,4.37]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,1.79,0.587]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181288-amsterdam",
  name: "Pand 12181288 (Amsterdam)",
  description: "Pand 12181288 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
