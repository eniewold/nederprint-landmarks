// Keizersgracht 796 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178129",
  origin: [121797.06,486321.92],
  groundHeight: 43.549,
  groundSamplePoints: [[-2.431,8.035],[-3.305,7.756],[-1.557,8.315],[-2.751,9.035]],
  groundNapM: 0.559,
  parts: [
  {
    vertices: [
      [-3.767,6.19,-0.55],
      [-0.271,7.31,-0.55],
      [3.761,-6.296,-0.55],
      [0.283,-7.28,-0.55],
      [-1.757,6.834,-0.55],
      [2.364,-6.691,-0.55],
      [-1.757,6.834,13.907],
      [-3.767,6.19,10.153],
      [-0.271,7.31,10.77],
      [0.283,-7.28,9.993],
      [2.364,-6.691,13.838],
      [3.761,-6.296,10.916],
    ],
    faces: [
      [3,0,4],
      [4,1,2],
      [5,3,4],
      [4,2,5],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [7,9,10],
      [10,6,7],
      [8,6,11],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.272,7.309],[-3.767,6.19]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.72,0.72],[3.91,5.6,0.65],[6.61,8.29,0.65],[9.3,10.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.63,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-796-amsterdam",
  name: "Keizersgracht 796",
  description: "De gevel aan de waterzijde is circa 3,67 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00892/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
