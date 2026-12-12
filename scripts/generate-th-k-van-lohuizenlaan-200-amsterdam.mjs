// Th. K. van Lohuizenlaan 200 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138693",
  origin: [124978.35,486670.61],
  groundHeight: 44.112,
  groundSamplePoints: [[-0.076,11.556],[-2.579,11.538],[2.427,11.573],[-0.084,12.605]],
  groundNapM: 1.122,
  parts: [
  {
    vertices: [
      [4.941,10.245,-0.55],
      [5.084,-10.157,-0.55],
      [-4.928,-10.229,-0.55],
      [-5.071,10.174,-0.55],
      [-4.928,-10.229,10.258],
      [5.084,-10.157,10.138],
      [-5.071,10.174,10.337],
      [4.941,10.245,10.217],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.939,10.241],[-5.072,10.17]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.46,0.65],[7.47,9.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.2,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "th-k-van-lohuizenlaan-200-amsterdam",
  name: "Th. K. van Lohuizenlaan 200",
  description: "De gevel aan de waterzijde is circa 10,01 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_11-43-26_00851/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
