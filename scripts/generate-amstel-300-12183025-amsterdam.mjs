// Amstel 300 · pand 183025 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183025",
  origin: [121963.99,486119.73],
  groundHeight: 43.85,
  groundSamplePoints: [[7.618,1.884],[6.794,4.799],[8.441,-1.031],[8.628,2.169]],
  groundNapM: 0.86,
  parts: [
  {
    vertices: [
      [-9.229,3.098,-0.55],
      [4.672,7.349,-0.55],
      [7.965,-4.312,-0.55],
      [-2.325,-7.589,-0.55],
      [-4.113,-1.975,-0.55],
      [-7.265,-2.98,-0.55],
      [6.518,0.809,-0.55],
      [-4.041,-2.201,-0.55],
      [-3.2,-4.843,-0.55],
      [7.222,-1.681,-0.55],
      [4.672,7.349,16.323],
      [-9.229,3.098,16.354],
      [-7.265,-2.98,16.398],
      [-4.113,-1.975,16.391],
      [-4.041,-2.201,16.393],
      [-4.041,-2.201,10.545],
      [6.518,0.809,10.829],
      [6.518,0.809,16.371],
      [-3.2,-4.843,14.684],
      [-2.325,-7.589,10.164],
      [7.965,-4.312,10.402],
      [7.222,-1.681,14.69],
    ],
    faces: [
      [6,8,7],
      [4,5,0],
      [4,1,6],
      [8,9,2],
      [8,2,3],
      [1,4,0],
      [8,6,9],
      [7,4,6],
      [0,11,10],
      [10,1,0],
      [11,0,5],
      [5,12,11],
      [13,5,4],
      [5,13,12],
      [14,15,16],
      [16,17,14],
      [15,7,8],
      [8,18,15],
      [15,4,7],
      [15,14,13],
      [4,15,13],
      [19,3,2],
      [2,20,19],
      [1,10,16],
      [16,6,1],
      [17,16,10],
      [6,16,9],
      [21,9,16],
      [9,21,20],
      [20,2,9],
      [19,8,3],
      [8,19,18],
      [13,14,17],
      [11,12,13],
      [17,10,13],
      [11,13,10],
      [16,15,18],
      [18,21,16],
      [21,18,19],
      [19,20,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.965,-4.313],[4.672,7.347]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.17,0.72],[4.36,6.5,0.65],[7.51,9.64,0.65],[10.65,12.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.42,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-300-12183025-amsterdam",
  name: "Amstel 300 · pand 183025",
  description: "De gevel aan de waterzijde is circa 12,12 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01750/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
