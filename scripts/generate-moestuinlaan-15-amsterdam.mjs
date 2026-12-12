// Moestuinlaan 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152377",
  origin: [121930.77,491363.13],
  groundHeight: 44.407,
  groundSamplePoints: [[-8.629,2.393],[-8.295,3.587],[-8.963,1.199],[-7.618,2.11]],
  groundNapM: 1.417,
  parts: [
  {
    vertices: [
      [-5.65,4.15,-0.55],
      [5.184,1.15,-0.55],
      [5.126,-0.301,-0.55],
      [6.612,-0.687,-0.55],
      [5.651,-4.115,-0.55],
      [-5.266,-1.1,-0.55],
      [-5.148,-0.72,-0.55],
      [-6.849,-0.139,-0.55],
      [-5.65,4.15,9.459],
      [-6.849,-0.139,9.186],
      [6.612,-0.687,9.368],
      [5.126,-0.301,9.367],
      [5.651,-4.115,9.15],
      [5.184,1.15,9.454],
      [-5.266,-1.1,9.154],
      [-5.148,-0.72,9.178],
    ],
    faces: [
      [6,1,2],
      [2,3,4],
      [2,5,6],
      [6,7,0],
      [5,2,4],
      [1,6,0],
      [9,0,7],
      [0,9,8],
      [2,11,3],
      [10,3,11],
      [3,10,12],
      [12,4,3],
      [1,13,11],
      [11,2,1],
      [12,5,4],
      [5,12,14],
      [14,6,5],
      [6,14,15],
      [15,7,6],
      [7,15,9],
      [0,8,13],
      [13,1,0],
      [12,10,11],
      [15,14,11],
      [8,9,15],
      [11,13,15],
      [12,11,14],
      [8,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.65,4.134],[-6.986,-0.641]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.78,0.65],[6.79,8.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.18,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-15-amsterdam",
  name: "Moestuinlaan 15",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02103/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
