// Oude Waal 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171842",
  origin: [122069.07,487348.9],
  groundHeight: 44.388,
  groundSamplePoints: [[6.106,5.033],[5.999,6.567],[5.176,7.332],[6.821,5.802]],
  groundNapM: 1.398,
  parts: [
  {
    vertices: [
      [2.718,6.339,-0.55],
      [6.01,3.279,-0.55],
      [-2.671,-6.292,-0.55],
      [-6.056,-3.336,-0.55],
      [-4.215,-4.944,-0.55],
      [-5.488,-3.833,-0.55],
      [2.988,6.087,-0.55],
      [4.538,4.647,-0.55],
      [-4.215,-4.944,13.235],
      [-2.671,-6.292,9.21],
      [-6.056,-3.336,12.096],
      [-5.488,-3.833,9.804],
      [-5.488,-3.833,11.708],
      [2.988,6.087,8.845],
      [2.988,6.087,11.933],
      [6.01,3.279,9.192],
      [2.718,6.339,12.123],
      [4.538,4.647,13.142],
    ],
    faces: [
      [6,5,3],
      [3,0,6],
      [2,7,1],
      [7,2,4],
      [7,5,6],
      [5,7,4],
      [9,4,2],
      [4,9,8],
      [11,3,5],
      [11,12,10],
      [3,11,10],
      [13,14,11],
      [12,11,14],
      [1,15,2],
      [9,2,15],
      [10,0,3],
      [0,10,16],
      [7,17,15],
      [15,1,7],
      [6,13,7],
      [17,7,13],
      [11,5,4],
      [4,8,11],
      [0,16,13],
      [13,6,0],
      [14,13,16],
      [8,9,15],
      [15,17,8],
      [11,8,17],
      [17,13,11],
      [10,12,14],
      [14,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.01,3.279],[2.719,6.339]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.59,0.72],[4.67,6.55,0.58],[7.45,9.34,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.98,
    sill: true,
    ledge: 4.11,
    top: {"center":2.25,"width":3.41,"peak":14.11,"eave":9.83,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-waal-15-amsterdam",
  name: "Oude Waal 15",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01998/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
