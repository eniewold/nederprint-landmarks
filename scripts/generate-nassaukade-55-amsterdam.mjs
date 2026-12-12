// Nassaukade 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167423",
  origin: [120390.21,488266.6],
  groundHeight: 44.123,
  groundSamplePoints: [[7.41,1.609],[7.46,0.091],[7.359,3.126],[8.459,1.643]],
  groundNapM: 1.133,
  parts: [
  {
    vertices: [
      [6.098,1.567,-0.55],
      [6.16,-1.469,-0.55],
      [-5.308,-4.543,-0.55],
      [-6.84,1.171,-0.55],
      [5.96,4.6,-0.55],
      [5.998,3.754,-0.55],
      [4.803,4.291,-0.55],
      [6.16,-1.469,16.625],
      [6.098,1.567,16.622],
      [-5.308,-4.543,16.906],
      [4.803,4.291,17.451],
      [4.803,4.291,16.649],
      [5.059,3.485,16.644],
      [5.059,3.485,17.022],
      [5.998,3.754,16.621],
      [5.998,3.754,14.031],
      [5.178,3.519,16.641],
      [-6.84,1.171,16.934],
      [5.96,4.6,13.776],
    ],
    faces: [
      [3,0,1],
      [1,2,3],
      [5,6,4],
      [0,6,5],
      [0,3,6],
      [0,8,1],
      [7,1,8],
      [7,2,1],
      [2,7,9],
      [13,11,12],
      [11,13,10],
      [15,16,14],
      [13,12,16],
      [9,3,2],
      [3,9,17],
      [3,17,11],
      [11,6,3],
      [11,10,18],
      [4,6,18],
      [11,18,6],
      [15,14,8],
      [0,5,15],
      [15,8,0],
      [4,18,5],
      [15,5,18],
      [9,7,12],
      [11,17,12],
      [8,14,16],
      [9,12,17],
      [8,16,12],
      [8,12,7],
      [13,16,10],
      [18,10,16],
      [15,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.161,-1.471],[5.96,4.599]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.43,0.72],[4.62,6.77,0.65],[7.78,9.92,0.65],[10.93,13.07,0.65],[14.08,16.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.58,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-55-amsterdam",
  name: "Nassaukade 55",
  description: "De gevel aan de waterzijde is circa 6,07 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01320/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
