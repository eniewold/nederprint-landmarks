// Lauriergracht 100 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169895",
  origin: [120460.04,487179.69],
  groundHeight: 43.284,
  groundSamplePoints: [[3.262,-7.727],[4.884,-7.039],[1.639,-8.415],[3.671,-8.694]],
  groundNapM: 0.294,
  parts: [
  {
    vertices: [
      [-5.976,5.102,-0.55],
      [0.521,7.84,-0.55],
      [5.981,-5.122,-0.55],
      [-0.51,-7.872,-0.55],
      [5.726,-5.228,-0.55],
      [-0.593,-7.677,-0.55],
      [-2.814,6.433,-0.55],
      [-0.593,-7.677,11.238],
      [-0.593,-7.677,11.197],
      [-0.51,-7.872,11.047],
      [5.981,-5.122,11.076],
      [0.521,7.84,11.056],
      [-2.814,6.433,14.219],
      [5.726,-5.228,11.129],
      [5.726,-5.228,11.318],
      [5.645,-5.035,11.318],
      [-5.976,5.102,11.277],
      [-0.492,-7.53,11.326],
      [1.347,-3.331,14.196],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [4,1,2],
      [6,4,5],
      [1,4,6],
      [9,5,3],
      [8,9,7],
      [5,9,8],
      [1,11,2],
      [10,2,11],
      [6,12,11],
      [11,1,6],
      [13,14,15],
      [10,4,2],
      [13,10,14],
      [4,10,13],
      [8,0,5],
      [0,8,16],
      [8,7,17],
      [0,16,6],
      [12,6,16],
      [9,3,4],
      [4,13,9],
      [11,12,18],
      [14,10,15],
      [11,18,15],
      [11,15,10],
      [17,18,16],
      [16,8,17],
      [12,16,18],
      [17,7,9],
      [15,18,17],
      [9,13,17],
      [15,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.511,-7.86],[5.98,-5.108]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.52,3.04,0.72],[4.42,6.06,0.58],[6.96,8.6,0.58],[9.5,11.14,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.5,
    sill: true,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-100-amsterdam",
  name: "Lauriergracht 100",
  description: "De gevel aan de waterzijde is circa 7,05 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01703/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
