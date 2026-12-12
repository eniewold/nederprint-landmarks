// Burgemeester Van Tienhovengracht 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129836",
  origin: [117216.23,487772.23],
  groundHeight: 43.387,
  groundSamplePoints: [[1.445,5.389],[2.682,5.063],[0.207,5.715],[1.712,6.404]],
  groundNapM: 0.397,
  parts: [
  {
    vertices: [
      [-3.491,-3.281,-0.55],
      [-1.375,4.746,-0.55],
      [3.577,3.442,-0.55],
      [1.461,-4.583,-0.55],
      [-1.264,-3.864,-0.55],
      [-1.383,-4.31,-0.55],
      [-3.026,-3.876,-0.55],
      [-2.909,-3.432,-0.55],
      [-2.41,0.82,-0.55],
      [2.543,-0.481,-0.55],
      [-1.264,-3.864,5.718],
      [1.461,-4.583,5.712],
      [2.543,-0.481,8.021],
      [-2.909,-3.432,5.721],
      [-3.026,-3.876,5.47],
      [-1.383,-4.31,5.467],
      [-2.41,0.82,8.029],
      [-3.491,-3.281,5.721],
      [3.577,3.442,5.794],
      [-1.375,4.746,5.799],
    ],
    faces: [
      [7,5,6],
      [7,0,8],
      [9,1,2],
      [4,9,3],
      [5,7,4],
      [1,9,8],
      [8,9,4],
      [8,4,7],
      [11,4,3],
      [4,11,10],
      [9,12,11],
      [11,3,9],
      [14,7,6],
      [7,14,13],
      [15,6,5],
      [6,15,14],
      [17,8,0],
      [8,17,16],
      [1,19,18],
      [18,2,1],
      [17,0,7],
      [7,13,17],
      [19,1,8],
      [8,16,19],
      [4,10,15],
      [15,5,4],
      [2,18,9],
      [12,9,18],
      [13,14,15],
      [16,17,13],
      [11,12,10],
      [13,15,10],
      [16,10,12],
      [16,13,10],
      [19,16,12],
      [12,18,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.576,3.431],[-1.375,4.736]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.05,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-11-amsterdam",
  name: "Burgemeester Van Tienhovengracht 11",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00896/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
