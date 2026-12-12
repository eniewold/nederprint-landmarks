// Prins Hendrikkade 104 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182438",
  origin: [122014.89,487632.04],
  groundHeight: 45.515,
  groundSamplePoints: [[8.954,-4.461],[8.445,-6.913],[9.463,-2.009],[9.982,-4.674]],
  groundNapM: 2.525,
  parts: [
  {
    vertices: [
      [8.74,0.703,-0.55],
      [6.613,-9.087,-0.55],
      [-9.108,0.595,-0.55],
      [-7.401,8.435,-0.55],
      [8.651,0.722,-0.55],
      [8.651,0.722,13.545],
      [-7.401,8.435,13.335],
      [8.74,0.703,13.546],
      [-9.108,0.595,13.293],
      [-2.138,4.0,16.306],
      [-2.138,4.0,13.4],
      [-4.086,-0.249,13.362],
      [-4.086,-0.249,16.15],
      [6.613,-9.087,13.494],
      [4.693,0.647,16.316],
      [4.693,0.647,13.489],
      [2.643,-4.369,16.136],
      [2.643,-4.369,13.448],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [3,6,4],
      [5,4,6],
      [4,5,0],
      [7,0,5],
      [8,3,2],
      [3,8,6],
      [12,10,11],
      [10,12,9],
      [8,2,1],
      [1,13,8],
      [0,7,13],
      [13,1,0],
      [10,9,15],
      [14,15,9],
      [15,14,16],
      [16,17,15],
      [12,11,17],
      [17,16,12],
      [6,8,10],
      [11,10,8],
      [13,7,5],
      [11,8,17],
      [6,10,5],
      [13,17,8],
      [15,5,10],
      [17,13,5],
      [5,15,17],
      [14,9,12],
      [12,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.614,-9.091],[8.651,0.718]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.18,0.72],[4.37,6.52,0.65],[7.53,9.67,0.65],[10.68,12.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.46,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "prins-hendrikkade-104-amsterdam",
  name: "Prins Hendrikkade 104",
  description: "De gevel aan de waterzijde is circa 10,02 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01912/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
