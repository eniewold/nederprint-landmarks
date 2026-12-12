// Amstel 262 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182619",
  origin: [121918.96,486273.63],
  groundHeight: 44.04,
  groundSamplePoints: [[6.074,1.368],[5.814,2.204],[6.335,0.531],[7.077,1.68]],
  groundNapM: 1.05,
  parts: [
  {
    vertices: [
      [5.305,-0.705,-0.55],
      [-3.988,-3.444,-0.55],
      [-5.221,0.741,-0.55],
      [3.103,3.269,-0.55],
      [4.265,2.64,-0.55],
      [-4.681,-1.095,-0.55],
      [4.879,0.664,-0.55],
      [-5.221,0.741,8.879],
      [-4.681,-1.095,12.322],
      [4.879,0.664,10.084],
      [4.265,2.64,10.348],
      [4.265,2.64,10.361],
      [3.705,1.967,11.241],
      [3.103,3.269,8.691],
      [5.305,-0.705,7.842],
      [4.879,0.664,10.479],
      [-3.988,-3.444,7.821],
      [3.209,1.095,12.499],
      [3.209,1.095,12.104],
      [3.04,1.159,12.304],
      [4.608,0.571,10.455],
    ],
    faces: [
      [5,2,3],
      [3,4,6],
      [6,0,1],
      [6,5,3],
      [5,6,1],
      [7,2,5],
      [5,8,7],
      [4,10,9],
      [9,6,4],
      [11,12,10],
      [3,13,4],
      [10,4,13],
      [11,10,13],
      [9,15,14],
      [0,6,14],
      [9,14,6],
      [2,7,13],
      [13,3,2],
      [16,5,1],
      [5,16,8],
      [16,1,0],
      [0,14,16],
      [18,12,17],
      [18,17,19],
      [9,20,15],
      [12,18,20],
      [9,10,12],
      [12,20,9],
      [7,8,13],
      [11,13,12],
      [19,17,12],
      [12,13,19],
      [19,13,8],
      [16,19,8],
      [20,16,14],
      [14,15,20],
      [19,16,18],
      [18,16,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.306,-0.706],[4.265,2.639]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.58,0.72],[4.66,6.36,0.58],[7.26,8.95,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.31,
    sill: true,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-262-amsterdam",
  name: "Amstel 262",
  description: "De gevel aan de waterzijde is circa 3,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01261/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
