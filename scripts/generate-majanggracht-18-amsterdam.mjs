// Majanggracht 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012083218",
  origin: [123844.76,487921.41],
  groundHeight: 43.395,
  groundSamplePoints: [[6.649,-1.971],[6.978,-0.856],[6.321,-3.087],[7.656,-2.268]],
  groundNapM: 0.405,
  parts: [
  {
    vertices: [
      [-4.506,3.593,-0.55],
      [-4.484,3.674,-0.55],
      [6.042,0.726,-0.55],
      [4.699,-3.835,-0.55],
      [-6.068,-0.696,-0.55],
      [-4.794,3.676,-0.55],
      [-6.068,-0.696,13.065],
      [4.699,-3.835,13.201],
      [-4.484,3.674,13.006],
      [-4.506,3.593,13.007],
      [6.042,0.726,13.136],
      [-4.794,3.676,13.003],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [5,11,0],
      [9,0,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.697,-3.821],[6.011,0.641]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.72],[4.28,6.34,0.65],[7.35,9.4,0.65],[10.41,12.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.11,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-18-amsterdam",
  name: "Majanggracht 18",
  description: "De gevel aan de waterzijde is circa 4,65 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02664/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
