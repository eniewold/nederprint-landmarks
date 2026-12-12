// Stoutenburggracht 11–17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012143835",
  origin: [127467.02,478551.92],
  groundHeight: 41.964,
  groundSamplePoints: [[-1.158,8.46],[-1.158,9.51],[-4.133,8.462],[1.817,8.459]],
  groundNapM: -1.026,
  parts: [
  {
    vertices: [
      [6.941,6.268,-0.55],
      [6.941,7.106,-0.55],
      [7.21,7.106,-0.55],
      [7.212,-6.982,-0.55],
      [-7.106,-6.986,-0.55],
      [-7.108,7.112,-0.55],
      [4.791,7.107,-0.55],
      [4.791,6.268,-0.55],
      [7.212,-6.982,10.951],
      [-7.106,-6.986,10.951],
      [7.21,7.106,10.942],
      [6.941,7.106,10.942],
      [6.941,6.268,10.943],
      [4.791,6.268,10.943],
      [4.791,7.107,10.942],
      [-7.108,7.112,10.942],
    ],
    faces: [
      [0,1,2],
      [7,4,5],
      [5,6,7],
      [0,2,3],
      [4,7,3],
      [7,0,3],
      [2,10,3],
      [8,3,10],
      [11,1,0],
      [0,12,11],
      [1,11,10],
      [10,2,1],
      [6,14,7],
      [13,7,14],
      [5,15,14],
      [14,6,5],
      [13,12,7],
      [0,7,12],
      [15,5,4],
      [4,9,15],
      [9,4,3],
      [3,8,9],
      [14,15,13],
      [10,11,12],
      [9,13,15],
      [8,10,12],
      [13,9,8],
      [8,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.209,7.106],[-7.109,7.113]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.42,0.72],[4.61,6.93,0.65],[7.94,10.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.9,
    sill: false,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "stoutenburggracht-1117-amsterdam",
  name: "Stoutenburggracht 11–17",
  description: "De gevel aan de waterzijde is circa 14,32 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_07-40-24_00468/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
