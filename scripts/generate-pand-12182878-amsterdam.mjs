// Pand 12182878 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182878",
  origin: [122019.55,485844.0],
  groundHeight: 43.509,
  groundSamplePoints: [[3.946,1.128],[4.388,-0.493],[3.505,2.748],[4.96,1.404]],
  groundNapM: 0.519,
  parts: [
  {
    vertices: [
      [-1.814,-3.844,-0.55],
      [-3.524,2.433,-0.55],
      [1.76,4.003,-0.55],
      [3.527,-2.48,-0.55],
      [-1.557,-3.948,-0.55],
      [-1.601,-3.785,-0.55],
      [3.527,-2.48,2.736],
      [1.76,4.003,2.72],
      [-3.524,2.433,2.887],
      [-1.557,-3.948,2.896],
      [-1.601,-3.785,2.896],
      [-1.814,-3.844,2.902],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [2,7,3],
      [6,3,7],
      [1,8,7],
      [7,2,1],
      [6,4,3],
      [4,6,9],
      [10,5,4],
      [4,9,10],
      [10,0,5],
      [0,10,11],
      [8,1,0],
      [0,11,8],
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
    line: [[3.527,-2.468],[1.761,4.014]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.06,0.678]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.523,2.444],[-1.768,-3.998]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.2,0.676]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.768,-3.998],[3.527,-2.468]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.09,0.594]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182878-amsterdam",
  name: "Pand 12182878 (Amsterdam)",
  description: "Pand 12182878 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
