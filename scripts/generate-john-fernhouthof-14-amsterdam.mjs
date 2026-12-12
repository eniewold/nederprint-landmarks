// John Fernhouthof 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246410",
  origin: [128413.95,485687.89],
  groundHeight: 43.835,
  groundSamplePoints: [[-4.257,-4.851],[-5.384,-3.861],[-3.13,-5.841],[-4.95,-5.64]],
  groundNapM: 0.845,
  parts: [
  {
    vertices: [
      [1.11,5.802,-0.55],
      [5.62,1.845,-0.55],
      [-1.112,-5.821,-0.55],
      [-5.619,-1.862,-0.55],
      [5.62,1.845,9.946],
      [1.11,5.802,9.92],
      [-1.112,-5.821,10.058],
      [-5.619,-1.862,9.973],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.62,-1.857],[-1.112,-5.816]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.3,0.65],[7.31,9.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.95,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-14-amsterdam",
  name: "John Fernhouthof 14",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000563/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
