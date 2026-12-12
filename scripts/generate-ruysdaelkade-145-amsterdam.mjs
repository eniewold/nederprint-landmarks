// Ruysdaelkade 145 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167234",
  origin: [120938.34,485207.02],
  groundHeight: 43.551,
  groundSamplePoints: [[-6.964,-1.215],[-6.921,-0.056],[-7.008,-2.375],[-8.013,-1.176]],
  groundNapM: 0.561,
  parts: [
  {
    vertices: [
      [-5.703,-3.6,-0.55],
      [-5.529,1.038,-0.55],
      [5.354,3.301,-0.55],
      [5.385,3.223,-0.55],
      [6.296,-0.643,-0.55],
      [5.103,-0.926,-0.55],
      [5.072,-0.846,-0.55],
      [-5.19,-3.47,-0.55],
      [-5.683,-3.075,-0.55],
      [5.354,3.301,14.916],
      [-5.529,1.038,15.088],
      [5.385,3.223,14.915],
      [-5.703,-3.6,13.1],
      [-5.19,-3.47,13.39],
      [-5.19,-3.47,15.077],
      [5.072,-0.846,14.914],
      [5.103,-0.926,14.914],
      [6.296,-0.643,14.895],
      [-5.683,-3.075,13.098],
      [-5.683,-3.075,15.085],
      [-5.283,-2.991,13.325],
      [-5.283,-2.991,15.079],
    ],
    faces: [
      [6,2,3],
      [6,4,5],
      [8,7,0],
      [2,6,1],
      [4,6,3],
      [1,7,8],
      [7,1,6],
      [1,10,9],
      [9,2,1],
      [2,9,11],
      [11,3,2],
      [12,0,7],
      [7,13,12],
      [13,7,6],
      [13,15,14],
      [15,13,6],
      [15,6,5],
      [5,16,15],
      [17,5,4],
      [5,17,16],
      [3,11,17],
      [17,4,3],
      [18,1,8],
      [18,19,10],
      [1,18,10],
      [18,8,0],
      [0,12,18],
      [19,18,20],
      [20,21,19],
      [21,20,13],
      [13,14,21],
      [18,12,13],
      [13,20,18],
      [10,19,21],
      [11,9,15],
      [16,17,15],
      [21,14,15],
      [10,15,9],
      [11,15,17],
      [21,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.528,1.053],[-5.702,-3.585]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.15,0.72],[5.23,7.69,0.58],[8.59,11.04,0.58],[11.94,14.4,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.04,
    sill: true,
    ledge: 4.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-145-amsterdam",
  name: "Ruysdaelkade 145",
  description: "De gevel aan de waterzijde is circa 4,64 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00453/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
