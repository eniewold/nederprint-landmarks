// Palmstraat 110–150 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173241",
  origin: [120590.31,488295.98],
  groundHeight: 43.342,
  groundSamplePoints: [[-5.458,1.99],[-7.093,-1.968],[-3.823,5.948],[-6.428,2.391]],
  groundNapM: 0.352,
  parts: [
  {
    vertices: [
      [-7.48,-6.43,-0.55],
      [-0.939,9.402,-0.55],
      [6.319,6.46,-0.55],
      [4.389,1.697,-0.55],
      [4.713,1.566,-0.55],
      [6.238,-4.923,-0.55],
      [-6.53,-7.919,-0.55],
      [-6.496,-4.05,-0.55],
      [3.512,-5.562,-0.55],
      [6.238,-4.923,13.988],
      [4.713,1.566,13.97],
      [4.389,1.697,13.967],
      [6.319,6.46,13.976],
      [-0.939,9.402,13.919],
      [-6.496,-4.05,11.403],
      [-6.496,-4.05,13.893],
      [3.512,-5.562,11.034],
      [3.512,-5.562,13.969],
      [-6.53,-7.919,11.318],
      [-7.48,-6.43,11.383],
    ],
    faces: [
      [3,1,2],
      [8,4,5],
      [7,6,0],
      [1,3,7],
      [4,8,3],
      [8,7,3],
      [6,7,8],
      [4,10,5],
      [9,5,10],
      [2,12,11],
      [11,3,2],
      [3,11,4],
      [10,4,11],
      [14,1,7],
      [14,15,13],
      [1,14,13],
      [1,13,2],
      [12,2,13],
      [17,14,16],
      [14,17,15],
      [16,6,8],
      [6,16,18],
      [18,0,6],
      [0,18,19],
      [16,8,5],
      [16,9,17],
      [9,16,5],
      [19,7,0],
      [7,19,14],
      [13,15,11],
      [11,12,13],
      [9,10,17],
      [17,11,15],
      [11,17,10],
      [18,16,14],
      [14,19,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.94,9.39],[-7.48,-6.441]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.05,0.72],[4.24,6.25,0.65],[7.26,9.27,0.65],[10.28,12.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.93,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmstraat-110150-amsterdam",
  name: "Palmstraat 110–150",
  description: "De gevel aan de waterzijde is circa 17,13 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02628/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
