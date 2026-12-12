// De Rijpgracht 59 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128652",
  origin: [119076.07,487794.99],
  groundHeight: 43.481,
  groundSamplePoints: [[-1.425,6.447],[-2.937,6.115],[0.087,6.779],[-1.65,7.473]],
  groundNapM: 0.491,
  parts: [
  {
    vertices: [
      [4.161,-4.467,-0.55],
      [-1.895,-5.798,-0.55],
      [-4.158,4.457,-0.55],
      [1.89,5.785,-0.55],
      [-3.614,1.991,-0.55],
      [2.432,3.334,-0.55],
      [2.727,2.003,-0.55],
      [3.258,-0.394,-0.55],
      [-2.856,-1.444,-0.55],
      [-3.32,0.655,-0.55],
      [-2.856,-1.444,12.229],
      [-1.895,-5.798,12.153],
      [-4.158,4.457,12.759],
      [-3.614,1.991,17.015],
      [1.89,5.785,12.744],
      [4.161,-4.467,12.144],
      [3.258,-0.394,12.215],
      [2.432,3.334,16.973],
      [-3.32,0.655,14.692],
      [-2.856,-1.444,14.594],
      [3.258,-0.394,14.544],
      [2.727,2.003,14.656],
    ],
    faces: [
      [5,2,3],
      [7,0,1],
      [6,9,4],
      [2,5,4],
      [8,7,1],
      [6,8,9],
      [4,5,6],
      [8,6,7],
      [11,8,1],
      [8,11,10],
      [12,2,4],
      [13,12,4],
      [2,12,14],
      [14,3,2],
      [15,1,0],
      [1,15,11],
      [7,16,15],
      [15,0,7],
      [3,14,5],
      [17,5,14],
      [18,4,9],
      [4,18,13],
      [10,9,8],
      [10,19,18],
      [9,10,18],
      [6,21,16],
      [16,7,6],
      [20,16,21],
      [20,10,16],
      [10,20,19],
      [5,17,21],
      [21,6,5],
      [12,13,14],
      [17,14,13],
      [11,15,16],
      [16,10,11],
      [19,20,21],
      [21,18,19],
      [18,17,13],
      [17,18,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.889,5.793],[-4.159,4.464]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.58,0.65],[7.59,9.76,0.65],[10.77,12.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.59,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-59-amsterdam",
  name: "De Rijpgracht 59",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00727/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
