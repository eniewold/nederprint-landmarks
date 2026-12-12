// Nieuwe Prinsengracht 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182212",
  origin: [122121.25,486278.83],
  groundHeight: 43.49,
  groundSamplePoints: [[3.067,-10.255],[4.279,-9.897],[1.855,-10.612],[2.77,-9.247]],
  groundNapM: 0.5,
  parts: [
  {
    vertices: [
      [4.809,-7.235,-0.55],
      [-0.038,-8.664,-0.55],
      [-4.822,7.187,-0.55],
      [0.072,8.651,-0.55],
      [3.805,-3.867,-0.55],
      [-1.064,-5.264,-0.55],
      [-1.634,-3.375,-0.55],
      [3.214,-1.886,-0.55],
      [0.072,8.651,11.292],
      [-4.822,7.187,11.427],
      [-1.634,-3.375,11.645],
      [-1.064,-5.264,14.497],
      [-0.038,-8.664,10.948],
      [4.809,-7.235,10.99],
      [3.214,-1.886,11.514],
      [3.214,-1.886,11.509],
      [3.113,-1.913,11.512],
      [3.805,-3.867,14.502],
    ],
    faces: [
      [4,0,1],
      [2,7,6],
      [7,2,3],
      [5,4,1],
      [6,7,5],
      [4,5,7],
      [2,9,8],
      [8,3,2],
      [9,2,6],
      [6,10,9],
      [12,5,1],
      [5,12,11],
      [12,1,0],
      [0,13,12],
      [15,16,14],
      [3,8,7],
      [15,7,8],
      [10,6,5],
      [5,11,10],
      [15,14,17],
      [4,7,15],
      [15,17,4],
      [4,17,13],
      [13,0,4],
      [9,10,16],
      [15,8,16],
      [9,16,8],
      [10,11,16],
      [14,16,17],
      [11,17,16],
      [11,12,17],
      [13,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.035,-8.667],[4.812,-7.238]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.17,0.72],[5.25,7.58,0.58],[8.48,10.8,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.44,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-23-amsterdam",
  name: "Nieuwe Prinsengracht 23",
  description: "De gevel aan de waterzijde is circa 5,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00477/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
