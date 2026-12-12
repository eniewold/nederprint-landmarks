// Da Costakade 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163719",
  origin: [119872.29,487053.99],
  groundHeight: 43.921,
  groundSamplePoints: [[7.925,0.543],[8.05,-1.117],[7.799,2.204],[8.972,0.623]],
  groundNapM: 0.931,
  parts: [
  {
    vertices: [
      [-7.801,2.595,-0.55],
      [6.327,3.761,-0.55],
      [6.78,-2.213,-0.55],
      [6.617,-2.232,-0.55],
      [6.777,-2.886,-0.55],
      [-5.6,-3.896,-0.55],
      [-6.007,0.204,-0.55],
      [-7.593,0.073,-0.55],
      [6.327,3.761,13.969],
      [-7.801,2.595,14.129],
      [-7.593,0.073,14.152],
      [-6.007,0.204,14.134],
      [6.777,-2.886,14.031],
      [6.617,-2.232,14.026],
      [-5.6,-3.896,14.171],
      [6.78,-2.213,14.024],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [6,1,3],
      [3,5,6],
      [1,6,0],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [11,7,6],
      [7,11,10],
      [3,13,4],
      [12,4,13],
      [12,5,4],
      [5,12,14],
      [11,6,5],
      [5,14,11],
      [15,3,2],
      [3,15,13],
      [1,8,2],
      [15,2,8],
      [14,12,13],
      [9,10,11],
      [15,8,13],
      [11,14,13],
      [9,11,8],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.83,-2.88],[6.327,3.763]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.3,0.72],[4.49,6.76,0.65],[7.77,10.03,0.65],[11.04,13.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.95,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-60-amsterdam",
  name: "Da Costakade 60",
  description: "De gevel aan de waterzijde is circa 6,66 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00608/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
