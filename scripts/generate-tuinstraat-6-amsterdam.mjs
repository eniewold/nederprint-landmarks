// Tuinstraat 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173394",
  origin: [120829.1,487888.39],
  groundHeight: 43.487,
  groundSamplePoints: [[2.66,-7.429],[1.346,-7.882],[3.974,-6.976],[3.002,-8.422]],
  groundNapM: 0.497,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 3 m².",
  parts: [
  {
    vertices: [
      [-2.433,5.332,-0.55],
      [0.809,6.499,-0.55],
      [4.851,-5.235,-0.55],
      [-0.406,-7.047,-0.55],
      [-4.432,4.642,-0.55],
      [2.264,-6.126,-0.55],
      [-1.652,5.651,-0.55],
      [4.851,-5.235,9.591],
      [0.809,6.499,9.773],
      [-1.652,5.651,13.16],
      [2.264,-6.126,13.151],
      [-0.406,-7.047,9.393],
      [-2.433,5.332,12.041],
      [-4.432,4.642,9.229],
    ],
    faces: [
      [6,2,5],
      [0,3,4],
      [2,6,1],
      [3,0,5],
      [6,5,0],
      [1,8,7],
      [7,2,1],
      [6,9,8],
      [8,1,6],
      [7,5,2],
      [5,7,10],
      [11,3,5],
      [5,10,11],
      [4,13,0],
      [12,0,13],
      [13,4,3],
      [3,11,13],
      [0,12,6],
      [9,6,12],
      [8,9,7],
      [10,7,9],
      [10,13,11],
      [12,10,9],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.408,-7.058],[4.849,-5.247]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.49,0.65],[7.5,9.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.24,
    sill: false,
    ledge: 3.72,
    top: {"center":2.78,"width":4.48,"peak":13.08,"eave":10.09,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-6-amsterdam",
  name: "Tuinstraat 6",
  description: "De gevel aan de waterzijde is circa 5,56 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00911/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
