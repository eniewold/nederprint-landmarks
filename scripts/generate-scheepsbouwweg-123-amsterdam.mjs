// Scheepsbouwweg 123 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249142",
  origin: [121790.24,491041.64],
  groundHeight: 44.261,
  groundSamplePoints: [[7.534,-2.081],[7.835,-0.992],[7.233,-3.17],[6.522,-1.802]],
  groundNapM: 1.271,
  parts: [
  {
    vertices: [
      [-5.825,-0.712,-0.55],
      [-4.619,3.643,-0.55],
      [5.824,0.752,-0.55],
      [4.62,-3.604,-0.55],
      [-3.313,-1.407,-0.55],
      [-2.722,3.117,-0.55],
      [-5.825,-0.712,3.644],
      [-3.313,-1.407,3.565],
      [-2.722,3.117,6.899],
      [-2.722,3.117,3.579],
      [-3.313,-1.407,6.848],
      [4.62,-3.604,6.964],
      [-4.619,3.643,3.639],
      [5.824,0.752,7.024],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [0,7,6],
      [10,9,7],
      [9,10,8],
      [7,4,3],
      [7,11,10],
      [11,7,3],
      [12,1,0],
      [0,6,12],
      [2,13,11],
      [11,3,2],
      [1,12,9],
      [9,5,1],
      [9,8,13],
      [2,5,9],
      [9,13,2],
      [6,7,9],
      [9,12,6],
      [10,11,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.619,-3.62],[5.823,0.736]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.93,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-123-amsterdam",
  name: "Scheepsbouwweg 123",
  description: "De gevel aan de waterzijde is circa 4,52 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00412/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
