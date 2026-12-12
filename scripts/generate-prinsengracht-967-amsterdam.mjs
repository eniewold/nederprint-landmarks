// Prinsengracht 967 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180180",
  origin: [121315.19,486160.31],
  groundHeight: 43.864,
  groundSamplePoints: [[-1.32,-6.539],[-2.56,-6.24],[-0.081,-6.838],[-1.566,-7.56]],
  groundNapM: 0.874,
  parts: [
  {
    vertices: [
      [-3.482,-4.617,-0.55],
      [-0.805,7.071,-0.55],
      [1.604,6.519,-0.55],
      [0.902,3.454,-0.55],
      [3.464,2.866,-0.55],
      [1.475,-5.812,-0.55],
      [-2.674,-1.086,-0.55],
      [2.292,-2.25,-0.55],
      [0.902,3.454,17.264],
      [1.604,6.519,17.231],
      [3.464,2.866,17.176],
      [-0.805,7.071,17.314],
      [-2.674,-1.086,16.719],
      [-2.674,-1.086,17.401],
      [2.292,-2.25,17.231],
      [2.292,-2.25,16.653],
      [-3.482,-4.617,17.127],
      [1.475,-5.812,17.064],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [6,7,0],
      [7,6,3],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [12,1,6],
      [12,13,11],
      [1,12,11],
      [1,11,9],
      [9,2,1],
      [4,10,15],
      [15,7,4],
      [14,15,10],
      [14,12,15],
      [12,14,13],
      [17,0,5],
      [0,17,16],
      [12,6,0],
      [0,16,12],
      [7,15,5],
      [17,5,15],
      [9,11,8],
      [14,10,8],
      [13,8,11],
      [13,14,8],
      [12,16,15],
      [17,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.483,-4.629],[1.475,-5.824]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.24,0.72],[4.43,6.66,0.65],[7.67,9.89,0.65],[10.9,13.13,0.65],[14.14,16.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.01,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-967-amsterdam",
  name: "Prinsengracht 967",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01563/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
