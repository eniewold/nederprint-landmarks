// Singel 371 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176929",
  origin: [121023.9,486924.0],
  groundHeight: 43.703,
  groundSamplePoints: [[-7.3,-1.854],[-7.158,-0.823],[-7.443,-2.884],[-8.34,-1.71]],
  groundNapM: 0.713,
  parts: [
  {
    vertices: [
      [-6.248,-4.083,-0.55],
      [-5.677,0.038,-0.55],
      [6.61,4.465,-0.55],
      [7.064,2.989,-0.55],
      [4.431,1.941,-0.55],
      [5.247,-0.626,-0.55],
      [4.513,1.685,-0.55],
      [-5.91,-1.646,-0.55],
      [6.61,4.465,12.088],
      [-5.677,0.038,12.452],
      [7.064,2.989,14.559],
      [4.431,1.941,14.789],
      [-6.248,-4.083,11.643],
      [5.247,-0.626,11.712],
      [-5.91,-1.646,14.883],
      [4.513,1.685,15.218],
    ],
    faces: [
      [4,2,3],
      [1,5,7],
      [5,0,7],
      [2,4,1],
      [5,1,6],
      [6,1,4],
      [1,9,8],
      [8,2,1],
      [2,8,3],
      [10,3,8],
      [10,4,3],
      [4,10,11],
      [12,0,5],
      [5,13,12],
      [12,7,0],
      [7,12,14],
      [4,11,6],
      [15,6,11],
      [9,1,7],
      [7,14,9],
      [6,15,13],
      [13,5,6],
      [8,9,11],
      [11,10,8],
      [14,15,11],
      [14,11,9],
      [15,14,12],
      [12,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.678,0.022],[-6.248,-4.099]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.41,0.72],[4.49,6.39,0.58],[7.29,9.19,0.58],[10.09,11.99,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 12.63,
    sill: false,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-371-amsterdam",
  name: "Singel 371",
  description: "De gevel aan de waterzijde is circa 4,16 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01383/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
