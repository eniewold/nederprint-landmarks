// Mauritskade 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166530",
  origin: [123456.4,486359.21],
  groundHeight: 43.506,
  groundSamplePoints: [[-4.862,4.821],[-3.876,5.789],[-5.847,3.853],[-5.598,5.57]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [6.523,-2.918,-0.55],
      [0.774,-4.931,-0.55],
      [-5.89,1.921,-0.55],
      [-5.714,2.095,-0.55],
      [-5.642,2.022,-0.55],
      [-2.193,5.42,-0.55],
      [-2.253,5.489,-0.55],
      [-1.948,5.793,-0.55],
      [0.774,-4.931,15.864],
      [6.523,-2.918,15.622],
      [-2.253,5.489,15.589],
      [-2.193,5.42,15.59],
      [-1.948,5.793,15.569],
      [-5.642,2.022,15.812],
      [-5.714,2.095,15.812],
      [-5.89,1.921,15.823],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [9,1,0],
      [1,9,8],
      [10,6,5],
      [5,11,10],
      [6,10,12],
      [12,7,6],
      [7,12,0],
      [9,0,12],
      [4,13,11],
      [11,5,4],
      [14,13,3],
      [4,3,13],
      [2,15,14],
      [14,3,2],
      [15,2,1],
      [1,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,11],
      [13,15,8],
      [12,11,9],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.945,5.794],[-5.887,1.922]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.45,4.21,0.72],[5.08,7.68,0.58],[8.58,11.17,0.58],[12.07,14.66,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.58,
    sill: true,
    ledge: 4.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-95-amsterdam",
  name: "Mauritskade 95",
  description: "De gevel aan de waterzijde is circa 5,53 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00729/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
