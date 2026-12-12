// Zieseniskade 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169570",
  origin: [120852.86,486111.01],
  groundHeight: 43.304,
  groundSamplePoints: [[3.711,4.57],[2.618,5.45],[4.804,3.69],[4.37,5.388]],
  groundNapM: 0.314,
  parts: [
  {
    vertices: [
      [0.678,5.274,-0.55],
      [5.049,1.753,-0.55],
      [-0.624,-5.296,-0.55],
      [-5.072,-1.696,-0.55],
      [4.292,0.812,-0.55],
      [-0.107,4.322,-0.55],
      [-0.624,-5.296,18.72],
      [4.292,0.812,18.709],
      [5.049,1.753,16.563],
      [0.678,5.274,16.499],
      [-0.107,4.322,18.691],
      [-5.072,-1.696,18.701],
      [2.928,3.339,16.703],
      [2.928,3.339,18.699],
      [3.522,1.427,18.706],
      [0.892,3.525,18.695],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [5,0,4],
      [2,5,4],
      [4,7,2],
      [6,2,7],
      [0,9,1],
      [8,1,9],
      [10,5,3],
      [3,11,10],
      [11,3,2],
      [2,6,11],
      [9,0,5],
      [5,10,9],
      [1,8,4],
      [7,4,8],
      [13,14,12],
      [12,15,13],
      [6,7,14],
      [10,11,15],
      [14,13,15],
      [11,6,15],
      [14,15,6],
      [9,10,15],
      [14,7,12],
      [9,15,12],
      [8,12,7],
      [8,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.05,1.759],[0.679,5.279]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.84,0.72],[4.92,7.21,0.58],[8.11,10.39,0.58],[11.29,13.58,0.58],[14.48,16.76,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.4,
    sill: true,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "zieseniskade-18-amsterdam",
  name: "Zieseniskade 18",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01431/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
