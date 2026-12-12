// Ruysdaelkade 167 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012235993",
  origin: [120936.66,485137.2],
  groundHeight: 43.504,
  groundSamplePoints: [[-7.676,-1.29],[-7.626,-0.005],[-7.726,-2.574],[-8.725,-1.249]],
  groundNapM: 0.514,
  parts: [
  {
    vertices: [
      [-6.427,-3.924,-0.55],
      [-6.229,1.212,-0.55],
      [4.637,3.77,-0.55],
      [7.41,1.682,-0.55],
      [7.926,-0.534,-0.55],
      [7.028,-0.745,-0.55],
      [5.225,1.166,-0.55],
      [-6.427,-3.924,14.976],
      [7.028,-0.745,12.058],
      [7.028,-0.745,15.091],
      [5.225,1.166,12.078],
      [5.225,1.166,15.123],
      [4.637,3.77,15.174],
      [7.41,1.682,12.194],
      [-6.229,1.212,15.081],
      [7.926,-0.534,12.106],
    ],
    faces: [
      [6,0,1],
      [1,2,6],
      [5,3,4],
      [0,6,5],
      [3,5,6],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,11,9],
      [9,8,10],
      [2,12,10],
      [10,6,2],
      [11,10,12],
      [6,10,3],
      [13,3,10],
      [1,14,2],
      [12,2,14],
      [7,1,0],
      [1,7,14],
      [3,13,15],
      [15,4,3],
      [8,5,4],
      [4,15,8],
      [11,12,14],
      [7,9,11],
      [11,14,7],
      [13,10,8],
      [8,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.228,1.227],[-6.426,-3.91]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.13,0.72],[5.21,7.64,0.58],[8.54,10.98,0.58],[11.88,14.32,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.96,
    sill: true,
    ledge: 4.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-167-amsterdam",
  name: "Ruysdaelkade 167",
  description: "De gevel aan de waterzijde is circa 5,14 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00829/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
