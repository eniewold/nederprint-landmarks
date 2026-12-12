// Nassaukade 366 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156684",
  origin: [120316.61,486553.45],
  groundHeight: 43.403,
  groundSamplePoints: [[7.767,3.747],[7.108,4.624],[8.426,2.87],[8.606,4.377]],
  groundNapM: 0.413,
  parts: [
  {
    vertices: [
      [5.299,4.632,-0.55],
      [5.371,4.688,-0.55],
      [8.007,1.178,-0.55],
      [-3.668,-4.084,-0.55],
      [-4.45,-2.454,-0.55],
      [-7.709,-4.024,-0.55],
      [-8.749,-1.823,-0.55],
      [-2.138,-3.394,-0.55],
      [-4.023,-3.344,-0.55],
      [-7.709,-4.024,16.168],
      [-4.45,-2.454,16.293],
      [-8.749,-1.823,16.117],
      [5.371,4.688,16.659],
      [5.299,4.632,16.656],
      [8.007,1.178,16.779],
      [-4.023,-3.344,13.666],
      [-3.668,-4.084,13.63],
      [-4.023,-3.344,16.314],
      [-2.138,-3.394,16.137],
      [-2.138,-3.394,16.389],
    ],
    faces: [
      [7,3,8],
      [4,5,6],
      [0,1,2],
      [4,7,8],
      [4,6,0],
      [7,0,2],
      [7,4,0],
      [9,5,4],
      [4,10,9],
      [11,6,5],
      [5,9,11],
      [0,13,1],
      [12,1,13],
      [1,12,2],
      [14,2,12],
      [6,11,0],
      [13,0,11],
      [16,8,3],
      [8,16,15],
      [15,4,8],
      [15,17,10],
      [4,15,10],
      [17,15,18],
      [18,19,17],
      [16,3,7],
      [7,18,16],
      [18,7,2],
      [18,14,19],
      [14,18,2],
      [16,18,15],
      [10,17,19],
      [11,9,10],
      [14,12,13],
      [10,19,13],
      [13,11,10],
      [14,13,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.005,1.182],[5.37,4.69]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.42,3.86,0.72],[4.89,7.82,0.65],[8.83,11.77,0.65],[12.78,15.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.64,
    sill: false,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-366-amsterdam",
  name: "Nassaukade 366",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_00968/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
