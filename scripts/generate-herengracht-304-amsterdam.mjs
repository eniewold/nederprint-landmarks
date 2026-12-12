// Herengracht 304 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176660",
  origin: [120897.66,487038.76],
  groundHeight: 44.295,
  groundSamplePoints: [[6.754,-0.461],[6.69,-1.233],[6.818,0.311],[7.8,-0.547]],
  groundNapM: 1.305,
  parts: [
  {
    vertices: [
      [-5.298,1.913,-0.55],
      [5.536,1.21,-0.55],
      [5.281,-1.878,-0.55],
      [-5.499,-1.179,-0.55],
      [-4.07,1.833,-0.55],
      [-4.075,-1.272,-0.55],
      [4.767,-1.845,-0.55],
      [4.866,1.253,-0.55],
      [4.767,-1.845,12.529],
      [4.767,-1.845,11.632],
      [4.866,1.253,11.591],
      [4.866,1.253,12.561],
      [-4.075,-1.272,12.512],
      [-4.075,-1.272,8.89],
      [-5.499,-1.179,8.85],
      [-4.07,1.833,12.544],
      [-4.07,1.833,8.948],
      [5.281,-1.878,11.451],
      [5.536,1.21,11.356],
      [-5.298,1.913,8.913],
    ],
    faces: [
      [3,4,5],
      [4,3,0],
      [6,1,2],
      [7,5,4],
      [1,6,7],
      [5,7,6],
      [10,11,9],
      [8,9,11],
      [13,5,6],
      [9,8,12],
      [9,13,6],
      [13,9,12],
      [14,3,5],
      [5,13,14],
      [12,16,13],
      [16,12,15],
      [1,18,2],
      [17,2,18],
      [14,0,3],
      [0,14,19],
      [7,10,18],
      [18,1,7],
      [17,6,2],
      [6,17,9],
      [0,19,4],
      [16,4,19],
      [16,15,10],
      [7,4,16],
      [11,10,15],
      [10,7,16],
      [18,10,9],
      [9,17,18],
      [14,13,16],
      [16,19,14],
      [12,8,11],
      [11,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.281,-1.894],[5.536,1.194]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.48,0.72],[5.0,7.35,0.58],[8.25,10.61,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.53,
    sill: true,
    ledge: 4.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-304-amsterdam",
  name: "Herengracht 304",
  description: "De gevel aan de waterzijde is circa 3,1 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01702/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
