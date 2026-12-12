// John Fernhouthof 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246396",
  origin: [128475.59,485635.26],
  groundHeight: 43.842,
  groundSamplePoints: [[-4.257,-4.85],[-5.327,-3.91],[-3.186,-5.791],[-4.95,-5.639]],
  groundNapM: 0.852,
  parts: [
  {
    vertices: [
      [-1.224,-5.72,-0.55],
      [-5.507,-1.958,-0.55],
      [1.225,5.707,-0.55],
      [5.507,1.948,-0.55],
      [-5.507,-1.958,9.681],
      [-1.224,-5.72,9.621],
      [5.507,1.948,9.597],
      [1.225,5.707,9.658],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.507,-1.955],[-1.225,-5.717]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.06,0.65],[7.07,8.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.59,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-42-amsterdam",
  name: "John Fernhouthof 42",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000571/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
