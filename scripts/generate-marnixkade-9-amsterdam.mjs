// Marnixkade 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173734",
  origin: [120579.43,488496.12],
  groundHeight: 43.364,
  groundSamplePoints: [[-7.454,2.926],[-7.983,1.579],[-6.925,4.273],[-8.431,3.31]],
  groundNapM: 0.374,
  parts: [
  {
    vertices: [
      [-5.14,5.127,-0.55],
      [7.256,0.258,-0.55],
      [5.138,-5.13,-0.55],
      [-7.257,-0.263,-0.55],
      [1.579,-3.732,-0.55],
      [-3.993,-1.545,-0.55],
      [-1.886,3.85,-0.55],
      [3.679,1.664,-0.55],
      [3.679,1.664,17.573],
      [-1.886,3.85,17.52],
      [-7.257,-0.263,13.588],
      [-3.993,-1.545,17.557],
      [5.138,-5.13,12.132],
      [7.256,0.258,12.068],
      [-5.14,5.127,13.564],
      [1.579,-3.732,17.61],
    ],
    faces: [
      [6,5,3],
      [3,0,6],
      [4,7,1],
      [1,2,4],
      [7,5,6],
      [5,7,4],
      [6,9,7],
      [8,7,9],
      [10,3,5],
      [5,11,10],
      [1,13,2],
      [12,2,13],
      [14,0,3],
      [3,10,14],
      [7,8,13],
      [13,1,7],
      [0,14,6],
      [9,6,14],
      [11,5,4],
      [4,15,11],
      [12,4,2],
      [4,12,15],
      [9,14,10],
      [10,11,9],
      [8,9,11],
      [11,15,8],
      [13,8,15],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.139,5.127],[-7.256,-0.262]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.88,0.72],[4.96,7.21,0.58],[8.11,10.35,0.58],[11.25,13.49,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.13,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-9-amsterdam",
  name: "Marnixkade 9",
  description: "De gevel aan de waterzijde is circa 5,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02220/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
