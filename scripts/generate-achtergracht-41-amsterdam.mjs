// Achtergracht 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183021",
  origin: [121957.56,486082.54],
  groundHeight: 43.799,
  groundSamplePoints: [[1.295,-4.28],[2.197,-4.001],[0.392,-4.558],[1.604,-5.283]],
  groundNapM: 0.809,
  parts: [
  {
    vertices: [
      [-2.716,2.424,-0.55],
      [0.943,3.524,-0.55],
      [2.701,-2.431,-0.55],
      [-0.908,-3.545,-0.55],
      [1.091,-2.928,-0.55],
      [-0.719,3.024,-0.55],
      [-0.719,3.024,11.274],
      [-2.716,2.424,7.64],
      [0.943,3.524,8.322],
      [2.701,-2.431,8.531],
      [-0.908,-3.545,7.751],
      [1.091,-2.928,11.397],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [7,0,3],
      [3,10,7],
      [10,3,4],
      [4,11,10],
      [9,4,2],
      [4,9,11],
      [7,11,6],
      [11,7,10],
      [8,6,9],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.908,-3.546],[2.702,-2.433]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.26,0.72],[4.34,6.0,0.58],[6.9,8.56,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.2,
    sill: true,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "achtergracht-41-amsterdam",
  name: "Achtergracht 41",
  description: "De gevel aan de waterzijde is circa 3,78 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01545/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
