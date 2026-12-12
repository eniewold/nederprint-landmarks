// Polygoongracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097626",
  origin: [128729.96,485341.31],
  groundHeight: 43.202,
  groundSamplePoints: [[-0.184,5.713],[5.68,0.555]],
  groundNapM: 0.212,
  parts: [
  {
    vertices: [
      [-3.582,-7.947,-0.55],
      [-7.421,-4.576,-0.55],
      [3.58,7.949,-0.55],
      [7.415,4.573,-0.55],
      [0.44,-3.369,-0.55],
      [-4.014,-0.697,-0.55],
      [7.415,4.573,11.4],
      [3.58,7.949,11.391],
      [-4.014,-0.697,5.519],
      [-4.014,-0.697,11.392],
      [0.174,-3.135,5.527],
      [0.174,-3.135,11.399],
      [-7.421,-4.576,5.421],
      [-3.582,-7.947,5.412],
      [0.44,-3.369,5.527],
      [0.44,-3.369,11.4],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [9,8,10],
      [10,11,9],
      [12,5,1],
      [5,12,8],
      [13,1,0],
      [1,13,12],
      [11,10,14],
      [14,15,11],
      [4,14,13],
      [13,0,4],
      [3,6,14],
      [14,4,3],
      [15,14,6],
      [8,12,13],
      [14,10,13],
      [8,13,10],
      [7,9,11],
      [15,6,11],
      [7,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.415,4.576],[3.58,7.953]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.46,0.65],[6.47,8.09,0.65],[9.1,10.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.35,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-12-amsterdam",
  name: "Polygoongracht 12",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000609/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
