// Bert Haanstrakade 466 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248146",
  origin: [128798.85,485405.13],
  groundHeight: 44.895,
  groundSamplePoints: [[-4.302,-4.897],[-3.287,-5.788],[-5.317,-4.007],[-4.994,-5.687]],
  groundNapM: 1.905,
  parts: [
  {
    vertices: [
      [1.388,5.671,-0.55],
      [5.448,2.105,-0.55],
      [-1.383,-5.667,-0.55],
      [-5.441,-2.105,-0.55],
      [1.327,-2.584,-0.55],
      [-2.622,1.104,-0.55],
      [5.448,2.105,12.6],
      [1.388,5.671,12.576],
      [-2.622,1.104,9.598],
      [-2.622,1.104,12.43],
      [-5.441,-2.105,9.775],
      [-1.383,-5.667,9.769],
      [1.327,-2.584,9.599],
      [1.327,-2.584,12.45],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [11,3,2],
      [3,11,10],
      [4,12,2],
      [11,2,12],
      [9,8,12],
      [12,13,9],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [10,11,12],
      [12,8,10],
      [7,9,6],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.441,-2.102],[-1.382,-5.663]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,6.14,0.65],[7.15,9.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.72,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "bert-haanstrakade-466-amsterdam",
  name: "Bert Haanstrakade 466",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00806/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
