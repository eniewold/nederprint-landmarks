// Burgemeester Van Tienhovengracht 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012070149",
  origin: [117259.15,487760.97],
  groundHeight: 43.534,
  groundSamplePoints: [[1.451,5.39],[2.641,5.077],[0.262,5.703],[1.719,6.405]],
  groundNapM: 0.544,
  parts: [
  {
    vertices: [
      [1.27,-4.952,-0.55],
      [-3.382,-3.294,-0.55],
      [-1.282,4.674,-0.55],
      [3.476,3.422,-0.55],
      [2.599,0.092,-0.55],
      [1.907,-2.534,-0.55],
      [-2.959,-1.688,-0.55],
      [-2.208,1.161,-0.55],
      [-1.282,4.674,5.645],
      [-2.208,1.161,7.616],
      [2.599,0.092,7.521],
      [3.476,3.422,5.654],
      [1.907,-2.534,7.678],
      [1.907,-2.534,6.73],
      [-2.959,-1.688,6.51],
      [-2.959,-1.688,7.786],
      [-3.382,-3.294,5.601],
      [1.27,-4.952,5.361],
    ],
    faces: [
      [2,3,4],
      [6,0,1],
      [5,7,4],
      [7,2,4],
      [0,6,5],
      [7,5,6],
      [8,2,7],
      [7,9,8],
      [3,11,4],
      [10,4,11],
      [4,10,13],
      [13,5,4],
      [12,13,10],
      [2,8,3],
      [11,3,8],
      [14,7,6],
      [14,15,9],
      [7,14,9],
      [15,14,13],
      [13,12,15],
      [16,6,1],
      [6,16,14],
      [17,1,0],
      [1,17,16],
      [5,13,17],
      [17,0,5],
      [9,10,8],
      [11,8,10],
      [10,9,12],
      [15,12,9],
      [14,16,17],
      [17,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.486,3.458],[-1.271,4.711]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.87,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-2-amsterdam",
  name: "Burgemeester Van Tienhovengracht 2",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00905/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
