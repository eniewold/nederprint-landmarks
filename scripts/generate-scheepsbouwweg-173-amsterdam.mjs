// Scheepsbouwweg 173 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249192",
  origin: [121829.55,491188.36],
  groundHeight: 44.239,
  groundSamplePoints: [[8.785,-2.471],[9.084,-1.398],[8.487,-3.545],[7.774,-2.19]],
  groundNapM: 1.249,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 10 m².",
  parts: [
  {
    vertices: [
      [-4.594,-0.763,-0.55],
      [-2.92,3.094,-0.55],
      [7.07,0.334,-0.55],
      [5.876,-3.961,-0.55],
      [-4.76,-0.982,-0.55],
      [-4.691,-0.736,-0.55],
      [5.962,-3.653,-0.55],
      [5.962,-3.653,6.828],
      [7.07,0.334,6.776],
      [5.962,-3.653,9.751],
      [-4.594,-0.763,6.702],
      [-4.594,-0.763,9.816],
      [-2.92,3.094,6.656],
      [-4.76,-0.982,9.752],
      [5.876,-3.961,9.671],
      [-4.691,-0.736,9.816],
    ],
    faces: [
      [0,4,5],
      [6,1,2],
      [0,6,3],
      [4,0,3],
      [6,0,1],
      [2,8,6],
      [7,6,8],
      [10,11,7],
      [9,7,11],
      [12,1,0],
      [0,10,12],
      [14,4,3],
      [4,14,13],
      [13,5,4],
      [5,13,15],
      [5,15,10],
      [10,0,5],
      [11,10,15],
      [1,12,2],
      [8,2,12],
      [7,9,14],
      [3,6,7],
      [7,14,3],
      [10,7,12],
      [8,12,7],
      [15,13,11],
      [14,9,11],
      [14,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.876,-3.976],[7.07,0.319]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.75,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-173-amsterdam",
  name: "Scheepsbouwweg 173",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01425/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
