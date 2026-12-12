// Groenburgwal 11–13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171549",
  origin: [121750.69,486935.71],
  groundHeight: 43.449,
  groundSamplePoints: [[-7.783,4.497],[-6.311,7.102],[-9.256,1.892],[-8.697,5.014]],
  groundNapM: 0.459,
  parts: [
  {
    vertices: [
      [-9.552,-1.376,-0.55],
      [-6.519,3.884,-0.55],
      [-3.662,9.043,-0.55],
      [9.629,0.924,-0.55],
      [3.731,-8.784,-0.55],
      [6.623,-4.023,-0.55],
      [1.527,-7.555,-0.55],
      [-6.519,3.884,20.08],
      [-9.552,-1.376,20.061],
      [1.527,-7.555,3.609],
      [1.527,-7.555,19.887],
      [-3.662,9.043,20.1],
      [6.623,-4.023,19.868],
      [6.623,-4.023,3.626],
      [9.629,0.924,19.884],
      [4.637,-2.625,19.902],
      [4.637,-2.625,3.758],
      [3.731,-8.784,3.48],
    ],
    faces: [
      [5,4,6],
      [6,0,1],
      [1,2,3],
      [1,5,6],
      [5,1,3],
      [8,1,0],
      [1,8,7],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [7,2,1],
      [2,7,11],
      [3,14,13],
      [13,5,3],
      [12,13,14],
      [2,11,14],
      [14,3,2],
      [12,16,13],
      [16,12,15],
      [16,15,10],
      [10,9,16],
      [17,6,4],
      [6,17,9],
      [5,13,17],
      [17,4,5],
      [7,8,10],
      [14,11,15],
      [15,12,14],
      [7,10,15],
      [7,15,11],
      [16,9,13],
      [17,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.663,9.042],[-9.553,-1.377]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.19,0.72],[4.38,6.57,0.65],[7.58,9.77,0.65],[10.78,12.98,0.65],[13.99,16.18,0.65],[17.19,19.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 20.02,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenburgwal-1113-amsterdam",
  name: "Groenburgwal 11–13",
  description: "De gevel aan de waterzijde is circa 11,97 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00022/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
