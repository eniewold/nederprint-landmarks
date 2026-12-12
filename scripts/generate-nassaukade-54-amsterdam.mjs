// Nassaukade 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165383",
  origin: [120389.73,488272.56],
  groundHeight: 44.276,
  groundSamplePoints: [[7.454,1.748],[7.291,3.229],[7.618,0.268],[8.498,1.864]],
  groundNapM: 1.286,
  parts: [
  {
    vertices: [
      [-6.86,1.176,-0.55],
      [5.784,4.562,-0.55],
      [6.44,-1.361,-0.55],
      [-5.336,-4.515,-0.55],
      [4.967,4.344,-0.55],
      [5.967,2.91,-0.55],
      [5.784,4.562,13.768],
      [4.967,4.344,16.456],
      [-5.336,-4.515,16.875],
      [6.44,-1.361,16.506],
      [-6.86,1.176,16.828],
      [5.967,2.91,14.384],
      [5.967,2.91,16.452],
      [5.066,3.91,16.461],
    ],
    faces: [
      [4,1,5],
      [0,2,3],
      [2,0,4],
      [2,4,5],
      [4,7,6],
      [6,1,4],
      [9,3,2],
      [3,9,8],
      [10,0,3],
      [3,8,10],
      [0,10,7],
      [7,4,0],
      [1,6,5],
      [11,5,6],
      [11,12,9],
      [2,5,11],
      [11,9,2],
      [11,13,12],
      [6,7,11],
      [13,11,7],
      [8,9,13],
      [7,10,13],
      [12,13,9],
      [8,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.44,-1.361],[5.785,4.561]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.42,0.65],[7.43,9.54,0.65],[10.55,12.65,0.65],[13.66,15.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.41,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-54-amsterdam",
  name: "Nassaukade 54",
  description: "De gevel aan de waterzijde is circa 5,96 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01319/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
