// Prinsengracht 354 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173840",
  origin: [120601.03,486804.69],
  groundHeight: 43.423,
  groundSamplePoints: [[6.661,2.626],[6.749,3.885],[6.574,1.366],[7.709,2.553]],
  groundNapM: 0.433,
  parts: [
  {
    vertices: [
      [5.15,0.318,-0.55],
      [4.509,0.016,-0.55],
      [-1.41,-2.888,-0.55],
      [-1.026,-3.678,-0.55],
      [-3.91,-5.068,-0.55],
      [-5.974,-0.781,-0.55],
      [5.489,5.223,-0.55],
      [5.326,2.869,-0.55],
      [-5.266,-2.253,-0.55],
      [-5.266,-2.253,13.632],
      [-3.91,-5.068,9.414],
      [-1.026,-3.678,9.394],
      [5.489,5.223,10.715],
      [-5.974,-0.781,11.351],
      [5.326,2.869,13.582],
      [-1.41,-2.888,10.581],
      [4.509,0.016,10.603],
      [5.15,0.318,10.591],
    ],
    faces: [
      [7,0,1],
      [2,3,4],
      [2,8,5],
      [5,6,7],
      [7,1,2],
      [8,2,4],
      [5,7,2],
      [10,8,4],
      [8,10,9],
      [11,4,3],
      [4,11,10],
      [5,13,12],
      [12,6,5],
      [6,12,7],
      [14,7,12],
      [15,2,1],
      [1,16,15],
      [2,15,11],
      [11,3,2],
      [13,5,8],
      [8,9,13],
      [17,1,0],
      [1,17,16],
      [7,14,17],
      [17,0,7],
      [14,12,9],
      [13,9,12],
      [15,14,9],
      [15,10,11],
      [14,16,17],
      [10,15,9],
      [14,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.14,0.2],[5.489,5.238]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.15,0.72],[5.23,7.53,0.58],[8.43,10.74,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.38,
    sill: true,
    ledge: 4.67,
  },
  {
    line: [[-1.411,-2.872],[5.14,0.2]],
    margin: 0.58,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.07,0.58],[5.15,7.38,0.58],[8.28,10.51,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-354-amsterdam",
  name: "Prinsengracht 354",
  description: "De gevel aan de waterzijde is circa 5,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02357/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
