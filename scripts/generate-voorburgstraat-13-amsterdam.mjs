// Voorburgstraat 1–3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012092163",
  origin: [118023.83,484638.48],
  groundHeight: 42.255,
  groundSamplePoints: [[9.065,0.015],[9.065,-2.774],[9.066,2.804],[10.115,0.015]],
  groundNapM: -0.735,
  parts: [
  {
    vertices: [
      [-7.729,5.544,-0.55],
      [7.716,5.578,-0.55],
      [7.716,-5.577,-0.55],
      [-7.704,-5.619,-0.55],
      [-7.717,0.123,-0.55],
      [7.716,0.171,-0.55],
      [-7.729,5.544,13.939],
      [-7.717,0.123,17.953],
      [-7.704,-5.619,13.72],
      [7.716,5.578,13.968],
      [7.716,0.171,17.972],
      [7.716,-5.577,13.733],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.715,-5.563],[7.716,5.593]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.76,0.72],[3.95,5.7,0.65],[6.71,8.46,0.65],[9.47,11.22,0.65],[12.23,13.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.62,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "voorburgstraat-13-amsterdam",
  name: "Voorburgstraat 1–3",
  description: "De gevel aan de waterzijde is circa 11,16 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-08-01_09-00-55_01467/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
