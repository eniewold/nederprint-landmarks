// Oudezijds Achterburgwal 144 · pand 178745 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178745",
  origin: [121617.38,487220.07],
  groundHeight: 43.873,
  groundSamplePoints: [[3.838,-2.418],[3.469,-2.991],[4.206,-1.844],[4.721,-2.985]],
  groundNapM: 0.883,
  parts: [
  {
    vertices: [
      [1.965,-2.835,-0.55],
      [-3.447,0.572,-0.55],
      [-1.983,2.822,-0.55],
      [3.439,-0.542,-0.55],
      [-0.377,1.827,-0.55],
      [1.104,0.907,-0.55],
      [2.671,-1.737,-0.55],
      [0.241,-1.75,-0.55],
      [-0.287,-1.418,-0.55],
      [-1.875,-0.418,-0.55],
      [-1.875,-0.418,11.952],
      [-0.287,-1.418,15.011],
      [-1.983,2.822,12.388],
      [-3.447,0.572,12.189],
      [0.241,-1.75,14.209],
      [1.104,0.907,14.991],
      [-0.377,1.827,12.148],
      [3.439,-0.542,11.461],
      [2.671,-1.737,11.529],
      [2.671,-1.737,13.634],
      [0.947,-1.153,13.819],
      [1.965,-2.835,14.212],
    ],
    faces: [
      [7,5,6],
      [5,3,6],
      [6,0,7],
      [4,8,9],
      [9,1,2],
      [8,5,7],
      [5,8,4],
      [4,9,2],
      [10,9,8],
      [8,11,10],
      [13,2,1],
      [2,13,12],
      [10,1,9],
      [1,10,13],
      [14,8,7],
      [8,14,11],
      [4,16,5],
      [15,5,16],
      [2,12,16],
      [16,4,2],
      [5,15,17],
      [17,3,5],
      [3,17,6],
      [18,6,17],
      [18,20,19],
      [18,19,21],
      [0,6,18],
      [18,21,0],
      [14,7,0],
      [0,21,14],
      [15,16,10],
      [10,11,15],
      [13,10,12],
      [16,12,10],
      [11,14,20],
      [17,15,20],
      [20,18,17],
      [11,20,15],
      [19,20,21],
      [14,21,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.965,-2.835],[3.439,-0.541]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.26,0.72],[4.34,6.12,0.58],[7.02,8.81,0.58],[9.71,11.5,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-144-12178745-amsterdam",
  name: "Oudezijds Achterburgwal 144 · pand 178745",
  description: "De gevel aan de waterzijde is circa 2,73 m breed. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01621/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
