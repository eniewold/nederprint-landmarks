// Nieuwe Prinsengracht 114 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181180",
  origin: [122510.0,486330.58],
  groundHeight: 44.119,
  groundSamplePoints: [[-2.403,8.181],[-3.6,7.829],[-1.205,8.533],[-2.699,9.188]],
  groundNapM: 1.129,
  parts: [
  {
    vertices: [
      [-4.42,6.183,-0.55],
      [0.37,7.594,-0.55],
      [4.412,-6.181,-0.55],
      [-0.379,-7.587,-0.55],
      [-0.861,-5.943,-0.55],
      [3.292,-2.365,-0.55],
      [-4.42,6.183,18.521],
      [-0.861,-5.943,17.898],
      [-0.861,-5.943,18.352],
      [1.272,-5.884,17.891],
      [1.272,-5.884,18.389],
      [3.292,-2.365,18.31],
      [3.292,-2.365,18.489],
      [0.37,7.594,18.628],
      [-0.379,-7.587,17.693],
      [4.412,-6.181,17.835],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,12,10],
      [10,9,11],
      [0,6,1],
      [13,1,6],
      [1,13,11],
      [11,5,1],
      [12,11,13],
      [14,4,3],
      [4,14,7],
      [14,3,2],
      [2,15,14],
      [5,11,15],
      [15,2,5],
      [8,10,12],
      [13,6,12],
      [8,12,6],
      [7,14,9],
      [15,11,9],
      [15,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.373,7.591],[-4.416,6.181]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.11,0.72],[5.19,7.68,0.58],[8.58,11.07,0.58],[11.97,14.47,0.58],[15.37,17.86,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.5,
    sill: true,
    ledge: 4.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-114-amsterdam",
  name: "Nieuwe Prinsengracht 114",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02531/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
