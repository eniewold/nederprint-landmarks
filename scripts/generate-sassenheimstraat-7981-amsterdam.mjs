// Sassenheimstraat 79–81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120391",
  origin: [118143.32,484660.28],
  groundHeight: 43.65,
  groundSamplePoints: [[-7.836,-0.062],[-7.831,-1.506],[-7.841,1.382],[-8.886,-0.066]],
  groundNapM: 0.66,
  parts: [
  {
    vertices: [
      [-6.496,2.815,-0.55],
      [6.615,2.853,-0.55],
      [6.629,-2.685,-0.55],
      [1.78,-2.699,-0.55],
      [1.78,-2.931,-0.55],
      [-6.477,-2.959,-0.55],
      [-6.174,2.816,-0.55],
      [6.624,-0.472,-0.55],
      [-3.472,-2.949,-0.55],
      [6.615,2.853,13.195],
      [-6.174,2.816,13.131],
      [1.78,-2.699,15.248],
      [6.629,-2.685,15.281],
      [6.624,-0.472,15.884],
      [-6.496,2.815,12.868],
      [-6.477,-2.959,12.99],
      [1.78,-2.931,15.184],
      [-3.472,-2.949,15.148],
      [-3.472,-2.949,15.436],
      [-2.311,-1.127,15.651],
      [-2.311,-1.127,16.348],
      [-1.899,-0.482,15.829],
    ],
    faces: [
      [3,1,7],
      [7,2,3],
      [3,4,8],
      [6,5,0],
      [1,3,6],
      [6,3,8],
      [5,6,8],
      [6,10,1],
      [9,1,10],
      [11,3,2],
      [2,12,11],
      [7,13,12],
      [12,2,7],
      [14,0,5],
      [5,15,14],
      [3,11,16],
      [16,4,3],
      [0,14,6],
      [10,6,14],
      [15,5,8],
      [17,18,15],
      [15,8,17],
      [17,8,4],
      [4,16,17],
      [19,20,18],
      [18,17,19],
      [19,21,20],
      [1,9,7],
      [13,7,9],
      [14,15,10],
      [20,10,15],
      [18,20,15],
      [11,12,13],
      [17,16,19],
      [21,19,11],
      [11,13,21],
      [16,11,19],
      [10,20,21],
      [13,9,21],
      [10,21,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.496,2.83],[-6.476,-2.945]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.14,0.72],[4.33,6.43,0.65],[7.44,9.54,0.65],[10.55,12.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.28,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "sassenheimstraat-7981-amsterdam",
  name: "Sassenheimstraat 79–81",
  description: "De gevel aan de waterzijde is circa 5,78 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-08-01_08-04-28_00107/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
