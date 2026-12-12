// Burgemeester Van Tienhovengracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012126684",
  origin: [117244.87,487764.68],
  groundHeight: 43.49,
  groundSamplePoints: [[1.448,5.393],[0.259,5.707],[2.638,5.08],[1.716,6.409]],
  groundNapM: 0.5,
  parts: [
  {
    vertices: [
      [-3.39,-3.3,-0.55],
      [-1.274,4.725,-0.55],
      [3.484,3.471,-0.55],
      [1.368,-4.555,-0.55],
      [-1.476,-3.805,-0.55],
      [-1.494,-3.874,-0.55],
      [-3.175,-3.619,-0.55],
      [-3.11,-3.374,-0.55],
      [-2.313,0.783,-0.55],
      [2.449,-0.456,-0.55],
      [-1.476,-3.805,5.6],
      [1.368,-4.555,5.6],
      [2.449,-0.456,7.904],
      [-1.274,4.725,5.673],
      [-2.313,0.783,7.896],
      [-3.39,-3.3,5.6],
      [3.484,3.471,5.689],
      [-3.11,-3.374,5.6],
      [-3.175,-3.619,5.463],
      [-1.494,-3.874,5.561],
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
      [10,4,3],
      [3,11,10],
      [9,12,11],
      [11,3,9],
      [13,1,8],
      [8,14,13],
      [15,8,0],
      [8,15,14],
      [1,13,2],
      [16,2,13],
      [2,16,9],
      [12,9,16],
      [18,7,6],
      [7,18,17],
      [15,0,7],
      [7,17,15],
      [4,10,19],
      [19,5,4],
      [18,6,5],
      [5,19,18],
      [13,14,12],
      [12,16,13],
      [14,15,17],
      [11,12,10],
      [18,19,17],
      [12,14,10],
      [10,17,19],
      [17,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.483,3.461],[-1.275,4.715]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.93,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-5-amsterdam",
  name: "Burgemeester Van Tienhovengracht 5",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00902/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
