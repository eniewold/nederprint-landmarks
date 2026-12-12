// Kwekerijlaan 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012072768",
  origin: [121908.2,491227.81],
  groundHeight: 44.488,
  groundSamplePoints: [[-5.57,-2.688],[-6.32,-1.693],[-4.819,-3.684],[-4.731,-2.056]],
  groundNapM: 1.498,
  parts: [
  {
    vertices: [
      [-0.144,-4.856,-0.55],
      [-4.697,1.13,-0.55],
      [0.59,5.151,-0.55],
      [5.14,-0.846,-0.55],
      [2.478,2.661,-0.55],
      [4.063,0.572,-0.55],
      [-0.144,-4.856,9.305],
      [5.14,-0.846,9.191],
      [2.478,2.661,9.164],
      [0.59,5.151,9.145],
      [4.063,0.572,12.031],
      [4.063,0.572,9.18],
      [2.478,2.661,12.044],
      [0.149,1.304,11.997],
      [0.149,1.304,9.209],
      [0.646,-0.074,9.224],
      [0.646,-0.074,11.981],
      [-4.697,1.13,9.26],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [1,4,0],
      [4,5,0],
      [7,0,3],
      [0,7,6],
      [2,9,4],
      [8,4,9],
      [8,12,11],
      [5,4,8],
      [10,11,12],
      [11,5,8],
      [16,14,15],
      [14,16,13],
      [14,13,8],
      [12,8,13],
      [5,11,3],
      [7,3,11],
      [1,17,9],
      [9,2,1],
      [16,15,11],
      [11,10,16],
      [17,1,0],
      [0,6,17],
      [12,13,16],
      [16,10,12],
      [8,9,14],
      [7,11,15],
      [17,14,9],
      [6,7,15],
      [14,17,15],
      [6,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.155,0.748],[-0.398,-5.064]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.25,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "kwekerijlaan-32-amsterdam",
  name: "Kwekerijlaan 32",
  description: "De gevel aan de waterzijde is circa 7,51 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00891/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
