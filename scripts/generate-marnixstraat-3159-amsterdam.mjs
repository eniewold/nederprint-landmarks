// Marnixstraat 31–59 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172598",
  origin: [120603.01,488423.69],
  groundHeight: 43.182,
  groundSamplePoints: [[6.556,-2.586],[7.848,0.688],[5.264,-5.861],[7.533,-2.972]],
  groundNapM: 0.192,
  parts: [
  {
    vertices: [
      [-2.724,8.641,-0.55],
      [7.884,4.461,-0.55],
      [2.716,-8.637,-0.55],
      [-7.886,-4.461,-0.55],
      [-1.294,8.077,-0.55],
      [-6.46,-5.021,-0.55],
      [-1.294,8.077,16.319],
      [-1.294,8.077,13.488],
      [-6.46,-5.021,13.49],
      [-6.46,-5.021,16.316],
      [2.716,-8.637,16.173],
      [-2.724,8.641,13.529],
      [-7.886,-4.461,13.531],
      [7.884,4.461,16.176],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [9,7,8],
      [7,9,6],
      [8,5,2],
      [8,10,9],
      [10,8,2],
      [11,0,3],
      [3,12,11],
      [8,3,5],
      [3,8,12],
      [1,13,10],
      [10,2,1],
      [7,6,13],
      [1,4,7],
      [7,13,1],
      [0,11,7],
      [7,4,0],
      [9,10,6],
      [13,6,10],
      [12,8,11],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.716,-8.64],[7.884,4.458]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.06,0.72],[4.25,6.31,0.65],[7.32,9.37,0.65],[10.38,12.44,0.65],[13.45,15.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.14,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-3159-amsterdam",
  name: "Marnixstraat 31–59",
  description: "De gevel aan de waterzijde is circa 14,08 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000100/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
