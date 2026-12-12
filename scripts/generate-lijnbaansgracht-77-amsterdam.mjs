// Lijnbaansgracht 77 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169035",
  origin: [120353.72,487695.35],
  groundHeight: 43.44,
  groundSamplePoints: [[-6.499,2.578],[-5.757,4.467],[-7.241,0.689],[-7.477,2.962]],
  groundNapM: 0.45,
  parts: [
  {
    vertices: [
      [3.796,-5.834,-0.55],
      [-6.723,-1.704,-0.55],
      [-3.755,5.852,-0.55],
      [6.73,1.643,-0.55],
      [2.263,-5.232,-0.55],
      [6.383,0.758,-0.55],
      [2.263,-5.232,13.616],
      [2.263,-5.232,10.663],
      [6.383,0.758,10.934],
      [6.383,0.758,13.596],
      [-3.755,5.852,13.628],
      [-6.723,-1.704,13.646],
      [6.73,1.643,13.594],
      [3.796,-5.834,10.733],
    ],
    faces: [
      [4,1,2],
      [2,3,5],
      [5,0,4],
      [4,2,5],
      [8,9,6],
      [6,7,8],
      [10,2,1],
      [1,11,10],
      [7,1,4],
      [7,6,11],
      [1,7,11],
      [2,10,12],
      [12,3,2],
      [3,12,8],
      [8,5,3],
      [9,8,12],
      [5,8,13],
      [13,0,5],
      [7,4,0],
      [0,13,7],
      [11,6,10],
      [12,10,9],
      [9,10,6],
      [13,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.759,5.863],[-6.726,-1.694]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,2.83,0.72],[3.79,5.33,0.65],[6.34,7.88,0.65],[9.13,10.68,0.65],[11.69,13.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.59,
    sill: false,
    ledge: 3.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-77-amsterdam",
  name: "Lijnbaansgracht 77",
  description: "De gevel aan de waterzijde is circa 8,12 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01016/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
