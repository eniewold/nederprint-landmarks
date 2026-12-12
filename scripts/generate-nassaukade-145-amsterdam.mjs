// Nassaukade 145 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159694",
  origin: [120033.04,487283.04],
  groundHeight: 43.939,
  groundSamplePoints: [[7.87,-1.215],[7.674,-2.7],[8.066,0.272],[8.911,-1.352]],
  groundNapM: 0.949,
  parts: [
  {
    vertices: [
      [6.14,-4.014,-0.55],
      [-6.748,-2.312,-0.55],
      [-5.874,4.304,-0.55],
      [6.924,1.931,-0.55],
      [6.6,-0.53,-0.55],
      [5.056,-3.869,-0.55],
      [5.864,2.128,-0.55],
      [5.566,-0.086,17.551],
      [5.566,-0.086,17.224],
      [6.6,-0.53,14.583],
      [6.6,-0.53,17.134],
      [-6.748,-2.312,16.692],
      [5.056,-3.869,17.265],
      [5.864,2.128,17.2],
      [5.864,2.128,16.249],
      [-5.874,4.304,16.62],
      [6.924,1.931,15.691],
      [6.14,-4.014,14.597],
      [5.642,0.481,17.218],
    ],
    faces: [
      [5,4,0],
      [6,1,2],
      [4,6,3],
      [6,4,5],
      [1,6,5],
      [10,8,9],
      [8,10,7],
      [11,1,5],
      [5,12,11],
      [2,15,14],
      [14,6,2],
      [13,14,15],
      [6,14,16],
      [16,3,6],
      [15,2,1],
      [1,11,15],
      [4,9,0],
      [17,0,9],
      [17,5,0],
      [5,17,12],
      [3,16,9],
      [9,4,3],
      [10,9,16],
      [8,7,18],
      [13,18,14],
      [9,8,12],
      [12,17,9],
      [11,12,8],
      [13,15,18],
      [11,8,15],
      [18,15,8],
      [10,16,18],
      [18,7,10],
      [14,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.14,-4.01],[6.924,1.934]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.19,0.65],[7.2,9.2,0.65],[10.21,12.2,0.65],[13.21,15.21,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.85,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-145-amsterdam",
  name: "Nassaukade 145",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01111/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
