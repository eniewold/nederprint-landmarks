// Rozenstraat 117 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168997",
  origin: [120445.39,487286.05],
  groundHeight: 43.757,
  groundSamplePoints: [[2.442,-6.454],[0.352,-7.287],[4.532,-5.622],[2.83,-7.43]],
  groundNapM: 0.767,
  parts: [
  {
    vertices: [
      [-6.243,3.256,-0.55],
      [2.195,6.883,-0.55],
      [2.329,6.984,-0.55],
      [6.123,-3.547,-0.55],
      [-2.238,-6.878,-0.55],
      [-5.683,1.837,-0.55],
      [-0.379,5.776,-0.55],
      [6.123,-3.547,11.08],
      [2.329,6.984,11.142],
      [2.195,6.883,11.142],
      [-0.379,5.776,8.355],
      [-0.379,5.776,11.133],
      [-5.683,1.837,11.106],
      [-5.683,1.837,8.433],
      [-2.238,-6.878,11.055],
      [0.001,4.562,11.126],
      [0.001,4.562,8.429],
      [-6.243,3.256,8.343],
    ],
    faces: [
      [6,5,0],
      [1,2,3],
      [5,3,4],
      [6,1,3],
      [5,6,3],
      [2,8,7],
      [7,3,2],
      [9,8,1],
      [2,1,8],
      [10,11,9],
      [1,6,10],
      [10,9,1],
      [13,5,4],
      [13,14,12],
      [14,13,4],
      [13,12,16],
      [15,16,12],
      [14,4,3],
      [3,7,14],
      [17,0,5],
      [5,13,17],
      [11,10,16],
      [16,15,11],
      [0,17,6],
      [10,6,17],
      [7,8,9],
      [12,14,15],
      [9,11,15],
      [7,15,14],
      [7,9,15],
      [13,16,17],
      [10,17,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.328,6.996],[-6.244,3.268]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.57,0.667],[3.76,5.22,0.65],[6.23,7.7,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.34,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[-2.238,-6.865],[6.122,-3.535]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.57,0.653],[3.76,5.3,0.65],[6.31,7.84,0.65],[8.85,10.38,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-117-amsterdam",
  name: "Rozenstraat 117 (Amsterdam)",
  description: "Rozenstraat 117 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01251/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
