// Prinsengracht 1055 · pand 178778 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178778",
  origin: [121725.55,486156.66],
  groundHeight: 44.254,
  groundSamplePoints: [[0.488,-3.695],[3.42,-2.863],[-2.443,-4.527],[0.775,-4.705]],
  groundNapM: 1.264,
  parts: [
  {
    vertices: [
      [6.665,0.685,-0.55],
      [6.734,0.644,-0.55],
      [5.983,-0.732,-0.55],
      [5.914,-0.692,-0.55],
      [-5.741,-4.06,-0.55],
      [-6.83,0.391,-0.55],
      [5.855,4.048,-0.55],
      [-3.131,-3.305,-0.55],
      [-3.346,1.395,-0.55],
      [-5.741,-4.06,15.48],
      [-3.131,-3.305,15.867],
      [6.734,0.644,16.529],
      [6.665,0.685,16.529],
      [-6.83,0.391,15.402],
      [5.914,-0.692,16.507],
      [5.983,-0.732,16.507],
      [-3.131,-3.305,16.371],
      [5.855,4.048,16.549],
      [-3.346,1.395,15.918],
      [-3.346,1.395,16.411],
      [-4.574,-2.024,16.364],
      [-4.574,-2.024,15.683],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [3,6,0],
      [1,3,0],
      [8,7,5],
      [6,3,8],
      [7,8,3],
      [9,4,7],
      [7,10,9],
      [0,12,11],
      [11,1,0],
      [13,5,4],
      [4,9,13],
      [14,3,2],
      [2,15,14],
      [10,7,3],
      [10,14,16],
      [14,10,3],
      [1,11,15],
      [15,2,1],
      [6,17,12],
      [12,0,6],
      [5,13,8],
      [18,8,13],
      [18,19,17],
      [6,8,18],
      [18,17,6],
      [20,21,10],
      [10,16,20],
      [20,18,21],
      [18,20,19],
      [9,10,21],
      [18,13,21],
      [9,21,13],
      [12,17,14],
      [15,11,14],
      [20,16,19],
      [19,14,17],
      [12,14,11],
      [14,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.742,-4.06],[5.982,-0.733]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.5,6.47,0.58],[7.37,9.33,0.58],[10.23,12.2,0.58],[13.1,15.07,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.71,
    sill: false,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1055-12178778-amsterdam",
  name: "Prinsengracht 1055 · pand 178778",
  description: "De gevel aan de waterzijde is circa 12,19 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01478/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
