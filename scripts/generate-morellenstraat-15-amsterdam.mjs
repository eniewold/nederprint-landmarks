// Morellenstraat 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125574",
  origin: [121913.76,491613.37],
  groundHeight: 44.219,
  groundSamplePoints: [[4.817,-1.328],[5.15,-0.123],[4.485,-2.533],[5.83,-1.607]],
  groundNapM: 1.229,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.858,3.396,-0.55],
      [4.181,1.455,-0.55],
      [2.852,-3.364,-0.55],
      [-4.187,-1.424,-0.55],
      [4.181,1.455,7.236],
      [-2.858,3.396,7.188],
      [2.852,-3.364,7.232],
      [-4.187,-1.424,7.184],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.851,-3.379],[4.181,1.441]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.51,6.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.19,
    sill: false,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-15-amsterdam",
  name: "Morellenstraat 15",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00324/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
