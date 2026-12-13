// Pand 12180953 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180953",
  origin: [122666.59,486084.11],
  groundHeight: 44.343,
  groundSamplePoints: [[3.056,1.099],[2.749,1.909],[3.364,0.289],[4.038,1.472]],
  groundNapM: 1.353,
  parts: [
  {
    vertices: [
      [-2.181,1.099,-0.55],
      [1.298,2.279,-0.55],
      [2.406,-1.001,-0.55],
      [-1.303,-2.292,-0.55],
      [-2.266,0.579,-0.55],
      [-2.044,0.676,-0.55],
      [2.406,-1.001,3.41],
      [1.298,2.279,3.407],
      [-2.266,0.579,3.408],
      [-1.303,-2.292,3.411],
      [-2.044,0.676,3.408],
      [-2.181,1.099,3.408],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,2],
      [6,2,7],
      [8,4,3],
      [3,9,8],
      [6,3,2],
      [3,6,9],
      [4,8,10],
      [10,5,4],
      [11,0,5],
      [5,10,11],
      [0,11,7],
      [7,1,0],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.409,-1.0],[1.179,2.24]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.179,2.24],[-2.411,1.02]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.411,1.02],[-1.301,-2.291]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.301,-2.291],[2.409,-1.0]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180953-amsterdam",
  name: "Pand 12180953 (Amsterdam)",
  description: "Pand 12180953 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03576/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
