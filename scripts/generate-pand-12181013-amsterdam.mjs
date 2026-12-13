// Pand 12181013 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181013",
  origin: [122506.72,486123.72],
  groundHeight: 43.263,
  groundSamplePoints: [[-1.433,4.28],[-2.975,3.765],[0.109,4.795],[-1.766,5.275]],
  groundNapM: 0.273,
  parts: [
  {
    vertices: [
      [-1.75,-3.918,-0.55],
      [-1.815,-3.742,-0.55],
      [-2.146,-3.855,-0.55],
      [-4.093,1.973,-0.55],
      [2.075,4.032,-0.55],
      [4.082,-1.97,-0.55],
      [4.082,-1.97,2.942],
      [2.075,4.032,2.963],
      [-4.093,1.973,2.997],
      [-2.146,-3.855,2.975],
      [-1.815,-3.742,2.974],
      [-1.75,-3.918,2.973],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [10,2,1],
      [2,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.079,4.029],[-4.09,1.969]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.29,0.666]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.084,-4.034],[4.086,-1.974]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.666]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.09,1.969],[-2.084,-4.034]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.3,0.655]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181013-amsterdam",
  name: "Pand 12181013 (Amsterdam)",
  description: "Pand 12181013 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02662/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
