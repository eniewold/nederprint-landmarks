// Majanggracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107036",
  origin: [123881.67,487943.73],
  groundHeight: 43.714,
  groundSamplePoints: [[-6.68,1.958],[-6.348,3.094],[-7.012,0.822],[-7.688,2.252]],
  groundNapM: 0.724,
  parts: [
  {
    vertices: [
      [-4.401,3.744,-0.55],
      [5.631,0.808,-0.55],
      [5.605,0.686,-0.55],
      [6.016,0.569,-0.55],
      [4.722,-3.856,-0.55],
      [-6.046,-0.707,-0.55],
      [-4.773,3.649,-0.55],
      [-4.444,3.555,-0.55],
      [4.722,-3.856,12.672],
      [6.016,0.569,12.714],
      [5.605,0.686,12.715],
      [-4.773,3.649,12.742],
      [-6.046,-0.707,12.701],
      [-4.444,3.555,12.741],
      [-4.401,3.744,12.743],
      [5.631,0.808,12.717],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [2,5,7],
      [5,2,4],
      [3,9,8],
      [8,4,3],
      [2,10,9],
      [9,3,2],
      [12,6,5],
      [6,12,11],
      [8,5,4],
      [5,8,12],
      [6,11,13],
      [13,7,6],
      [13,0,7],
      [0,13,14],
      [1,15,10],
      [10,2,1],
      [0,14,15],
      [15,1,0],
      [8,9,10],
      [11,12,13],
      [15,14,13],
      [13,12,10],
      [10,15,13],
      [8,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.72,3.851],[-6.048,-0.693]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.12,0.65],[7.13,9.07,0.65],[10.08,12.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.67,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-3-amsterdam",
  name: "Majanggracht 3",
  description: "De gevel aan de waterzijde is circa 4,73 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02878/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
