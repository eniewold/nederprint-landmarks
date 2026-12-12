// Admiralengracht 180 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012082136",
  origin: [118889.31,487193.85],
  groundHeight: 44.536,
  groundSamplePoints: [[-4.994,-1.038],[-4.731,-2.515],[-5.256,0.439],[-6.027,-1.222]],
  groundNapM: 1.546,
  parts: [
  {
    vertices: [
      [-4.189,2.145,-0.55],
      [3.938,3.589,-0.55],
      [4.257,1.79,-0.55],
      [3.072,-0.576,-0.55],
      [3.43,-2.595,-0.55],
      [-3.139,-3.762,-0.55],
      [3.938,3.589,13.726],
      [-4.189,2.145,13.646],
      [-3.139,-3.762,13.611],
      [3.43,-2.595,13.676],
      [3.072,-0.576,13.688],
      [4.257,1.79,13.715],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [0,3,5],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [2,11,10],
      [10,3,2],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.189,2.152],[-3.14,-3.756]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.58,0.65],[7.59,9.76,0.65],[10.77,12.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.58,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-180-amsterdam",
  name: "Admiralengracht 180",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00079/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
