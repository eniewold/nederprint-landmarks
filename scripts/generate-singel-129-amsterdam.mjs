// Singel 129 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180269",
  origin: [121180.13,487592.61],
  groundHeight: 43.704,
  groundSamplePoints: [[-4.949,2.37],[-5.464,1.586],[-5.827,2.947],[-5.312,3.731]],
  groundNapM: 0.714,
  parts: [
  {
    vertices: [
      [-2.789,3.185,-0.55],
      [4.725,0.008,-0.55],
      [2.921,-3.241,-0.55],
      [-4.849,0.046,-0.55],
      [3.887,0.362,-0.55],
      [4.113,-1.093,-0.55],
      [-1.44,-1.395,-0.55],
      [3.564,-2.081,-0.55],
      [4.113,-1.093,6.386],
      [4.725,0.008,6.321],
      [3.887,0.362,6.853],
      [4.113,-1.093,10.42],
      [3.797,-1.074,6.559],
      [3.797,-1.074,10.444],
      [2.921,-3.241,9.114],
      [3.564,-2.081,10.453],
      [-1.44,-1.395,10.825],
      [-1.44,-1.395,8.899],
      [-0.644,0.283,10.779],
      [3.887,0.362,10.448],
      [-4.849,0.046,11.085],
      [-2.789,3.185,10.958],
    ],
    faces: [
      [6,3,0],
      [5,4,1],
      [7,2,6],
      [4,6,0],
      [4,7,6],
      [7,4,5],
      [1,9,5],
      [8,5,9],
      [4,10,9],
      [9,1,4],
      [12,13,11],
      [11,8,12],
      [7,15,14],
      [14,2,7],
      [8,11,15],
      [7,5,8],
      [8,15,7],
      [17,18,16],
      [10,19,13],
      [13,12,10],
      [17,6,2],
      [2,14,17],
      [17,3,6],
      [17,16,20],
      [3,17,20],
      [0,21,10],
      [10,4,0],
      [19,10,21],
      [21,0,3],
      [3,20,21],
      [8,9,10],
      [10,12,8],
      [15,18,14],
      [17,14,18],
      [13,19,18],
      [15,11,13],
      [20,16,18],
      [15,13,18],
      [21,20,18],
      [21,18,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.79,3.199],[-4.851,0.06]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.27,0.72],[5.35,7.51,0.58],[8.36,10.52,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.93,
    sill: true,
    ledge: 4.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-129-amsterdam",
  name: "Singel 129",
  description: "De gevel aan de waterzijde is circa 3,76 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00369/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
