// Lamonggracht 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125582",
  origin: [123671.37,487965.71],
  groundHeight: 43.453,
  groundSamplePoints: [[6.097,-1.783],[6.421,-0.692],[5.773,-2.875],[7.104,-2.082]],
  groundNapM: 0.463,
  parts: [
  {
    vertices: [
      [-3.54,3.376,-0.55],
      [5.452,0.77,-0.55],
      [4.157,-3.597,-0.55],
      [-5.377,-0.799,-0.55],
      [-4.349,1.537,-0.55],
      [2.651,1.582,-0.55],
      [-5.377,-0.799,12.383],
      [4.157,-3.597,12.404],
      [5.452,0.77,12.379],
      [2.651,1.582,12.373],
      [1.644,-0.271,15.022],
      [1.644,-0.271,12.383],
      [2.651,1.582,14.986],
      [-3.54,3.376,14.91],
      [-4.349,1.537,12.37],
      [-4.349,1.537,14.946],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [5,3,4],
      [3,5,2],
      [6,3,2],
      [2,7,6],
      [5,9,1],
      [8,1,9],
      [9,12,11],
      [10,11,12],
      [0,13,9],
      [9,5,0],
      [12,9,13],
      [14,4,3],
      [3,6,14],
      [1,8,2],
      [7,2,8],
      [14,0,4],
      [14,15,13],
      [0,14,13],
      [15,14,11],
      [11,10,15],
      [12,13,10],
      [15,10,13],
      [8,9,11],
      [14,6,11],
      [7,8,11],
      [7,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.155,-3.582],[5.451,0.784]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.96,0.65],[6.97,8.83,0.65],[9.84,11.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.34,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-20-amsterdam",
  name: "Lamonggracht 20",
  description: "De gevel aan de waterzijde is circa 4,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02712/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
