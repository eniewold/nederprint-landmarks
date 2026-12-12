// Brantasgracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132344",
  origin: [123533.01,488034.37],
  groundHeight: 43.823,
  groundSamplePoints: [[6.091,-1.787],[5.781,-2.84],[6.401,-0.733],[7.098,-2.083]],
  groundNapM: 0.833,
  parts: [
  {
    vertices: [
      [-4.181,2.717,-0.55],
      [-3.901,3.443,-0.55],
      [5.42,0.708,-0.55],
      [4.179,-3.505,-0.55],
      [-5.41,-0.691,-0.55],
      [-4.796,1.402,-0.55],
      [-4.462,1.333,-0.55],
      [2.063,1.693,-0.55],
      [-5.41,-0.691,12.205],
      [4.179,-3.505,12.304],
      [1.478,0.106,14.788],
      [1.478,0.106,12.223],
      [2.063,1.693,12.196],
      [2.063,1.693,14.782],
      [5.42,0.708,12.231],
      [-3.901,3.443,14.742],
      [-4.796,1.402,12.168],
      [-4.462,1.333,14.751],
      [-4.462,1.333,12.171],
      [-4.181,2.717,14.745],
    ],
    faces: [
      [7,0,1],
      [7,2,3],
      [6,4,5],
      [0,7,6],
      [7,4,6],
      [4,7,3],
      [8,4,3],
      [3,9,8],
      [12,13,11],
      [10,11,13],
      [7,12,2],
      [14,2,12],
      [2,14,3],
      [9,3,14],
      [1,15,12],
      [12,7,1],
      [13,12,15],
      [16,5,4],
      [4,8,16],
      [17,18,11],
      [11,10,17],
      [15,1,0],
      [0,19,15],
      [18,0,6],
      [18,17,19],
      [0,18,19],
      [5,16,6],
      [18,6,16],
      [13,15,10],
      [17,10,19],
      [19,10,15],
      [14,12,11],
      [16,8,18],
      [9,14,11],
      [18,8,11],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.176,-3.512],[5.416,0.701]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.87,0.72],[4.06,5.89,0.65],[6.9,8.73,0.65],[9.74,11.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.2,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-4-amsterdam",
  name: "Brantasgracht 4",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02572/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
