// Pand bij Van Noordtgracht (233917) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012233917",
  origin: [120607.87,489078.49],
  groundHeight: 44.705,
  groundSamplePoints: [[2.586,5.767],[5.124,5.214],[0.048,6.319],[-3.212,7.104]],
  groundNapM: 1.715,
  parts: [
  {
    vertices: [
      [5.338,-5.92,-0.55],
      [-7.559,-3.073,-0.55],
      [-5.761,5.166,-0.55],
      [-2.984,4.616,-0.55],
      [-2.776,5.556,-0.55],
      [7.376,3.347,-0.55],
      [-2.776,5.556,8.599],
      [-2.984,4.616,8.618],
      [7.376,3.347,8.605],
      [-7.559,-3.073,8.785],
      [5.338,-5.92,8.794],
      [-5.761,5.166,8.618],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,4,3],
      [3,7,6],
      [4,6,5],
      [8,5,6],
      [9,1,0],
      [0,10,9],
      [11,2,1],
      [1,9,11],
      [2,11,7],
      [7,3,2],
      [5,8,0],
      [10,0,8],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.187,2.598],[-5.723,5.154]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.65,0.72],[3.84,5.39,0.65],[6.4,7.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.59,
    sill: false,
    ledge: 3.17,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-van-noordtgracht-233917-amsterdam",
  name: "Pand bij Van Noordtgracht (233917)",
  description: "De gevel aan de waterzijde is circa 13,16 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00297/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
