// Da Costakade 214 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153713",
  origin: [120049.55,486595.48],
  groundHeight: 43.821,
  groundSamplePoints: [[6.004,2.557],[6.484,1.414],[5.524,3.699],[6.972,2.964]],
  groundNapM: 0.831,
  parts: [
  {
    vertices: [
      [-5.729,0.249,-0.55],
      [3.8,4.33,-0.55],
      [5.719,-0.239,-0.55],
      [-2.811,-3.868,-0.55],
      [-3.82,-4.25,-0.55],
      [-5.259,-0.859,-0.55],
      [4.192,3.396,-0.55],
      [-5.729,0.249,12.826],
      [-5.259,-0.859,15.724],
      [-2.811,-3.868,15.321],
      [5.719,-0.239,15.085],
      [4.192,3.396,15.482],
      [-3.82,-4.25,15.353],
      [3.8,4.33,13.038],
    ],
    faces: [
      [6,0,1],
      [6,2,3],
      [3,4,5],
      [0,6,5],
      [6,3,5],
      [7,0,5],
      [5,8,7],
      [10,3,2],
      [3,10,9],
      [6,11,10],
      [10,2,6],
      [12,5,4],
      [5,12,8],
      [0,7,1],
      [13,1,7],
      [9,4,3],
      [4,9,12],
      [1,13,6],
      [11,6,13],
      [11,8,9],
      [9,10,11],
      [12,9,8],
      [7,8,13],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.719,-0.251],[3.799,4.319]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.16,0.72],[5.24,7.72,0.58],[8.62,11.09,0.58],[11.99,14.46,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.1,
    sill: true,
    ledge: 4.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-214-amsterdam",
  name: "Da Costakade 214",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01549/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
