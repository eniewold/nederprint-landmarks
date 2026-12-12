// Jacob van Lennepkade 356 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156264",
  origin: [119150.11,486216.9],
  groundHeight: 43.653,
  groundSamplePoints: [[2.829,-7.408],[1.595,-7.869],[4.064,-6.948],[3.196,-8.392]],
  groundNapM: 0.663,
  parts: [
  {
    vertices: [
      [4.827,-5.233,-0.55],
      [-0.112,-7.077,-0.55],
      [-4.819,5.184,-0.55],
      [0.1,7.076,-0.55],
      [0.393,6.316,-0.55],
      [-4.521,4.408,-0.55],
      [0.1,7.076,11.926],
      [-4.819,5.184,11.93],
      [-4.521,4.408,14.073],
      [-0.112,-7.077,14.559],
      [4.827,-5.233,14.517],
      [-2.53,5.75,12.686],
      [-2.53,5.75,14.032],
      [0.007,6.166,14.032],
      [0.393,6.316,14.029],
      [-3.591,4.769,14.065],
    ],
    faces: [
      [2,3,4],
      [4,0,1],
      [5,2,4],
      [4,1,5],
      [2,7,6],
      [6,3,2],
      [7,2,5],
      [5,8,7],
      [8,5,1],
      [1,9,8],
      [10,1,0],
      [1,10,9],
      [12,13,11],
      [3,6,4],
      [14,4,6],
      [4,14,0],
      [10,0,14],
      [11,15,12],
      [7,8,15],
      [13,14,6],
      [7,15,11],
      [11,13,6],
      [6,7,11],
      [10,14,13],
      [8,9,15],
      [13,12,15],
      [10,15,9],
      [10,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.112,-7.065],[4.826,-5.222]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.49,3.39,0.72],[4.35,6.74,0.65],[7.75,10.15,0.65],[11.16,13.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.47,
    sill: false,
    ledge: 3.96,
    top: {"center":2.64,"width":4.19,"peak":16.94,"eave":14.32,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-356-amsterdam",
  name: "Jacob van Lennepkade 356",
  description: "De gevel aan de waterzijde is circa 5,27 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00415/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
