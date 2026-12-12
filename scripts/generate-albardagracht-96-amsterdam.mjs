// Albardagracht 96 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240131",
  origin: [115220.47,488237.62],
  groundHeight: 42.62,
  groundSamplePoints: [[4.082,-1.834],[5.132,-1.812]],
  groundNapM: -0.37,
  parts: [
  {
    vertices: [
      [-2.761,3.793,-0.55],
      [2.612,3.909,-0.55],
      [2.777,-3.781,-0.55],
      [-2.424,-3.899,-0.55],
      [-2.424,-3.686,-0.55],
      [-2.615,-3.69,-0.55],
      [2.612,3.909,12.217],
      [-2.761,3.793,12.164],
      [-2.615,-3.69,11.895],
      [-2.424,-3.686,11.897],
      [-2.424,-3.899,11.889],
      [2.777,-3.781,11.941],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.427,-3.903],[2.773,-3.786]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.72,0.65],[6.73,8.48,0.65],[9.49,11.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.88,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-96-amsterdam",
  name: "Albardagracht 96",
  description: "De gevel aan de waterzijde is circa 5,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02156/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
