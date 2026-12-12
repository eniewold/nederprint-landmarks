// Stadhouderskade 120 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157781",
  origin: [121740.65,485631.28],
  groundHeight: 44.287,
  groundSamplePoints: [[-2.405,7.071],[-3.831,6.59],[-0.98,7.551],[-2.741,8.066]],
  groundNapM: 1.297,
  parts: [
  {
    vertices: [
      [4.732,-4.973,-0.55],
      [-0.743,-6.786,-0.55],
      [-4.825,4.82,-0.55],
      [0.877,6.742,-0.55],
      [3.742,-1.963,-0.55],
      [-1.671,-4.146,-0.55],
      [-1.671,-4.146,15.857],
      [-1.671,-4.146,15.508],
      [3.742,-1.963,15.673],
      [3.742,-1.963,15.94],
      [4.732,-4.973,15.34],
      [-4.825,4.82,15.338],
      [0.877,6.742,15.443],
      [-0.743,-6.786,15.215],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [6,7,8],
      [8,9,6],
      [4,8,10],
      [10,0,4],
      [11,2,5],
      [7,6,11],
      [11,5,7],
      [2,11,3],
      [12,3,11],
      [3,12,4],
      [8,4,12],
      [9,8,12],
      [13,5,1],
      [5,13,7],
      [13,1,0],
      [0,10,13],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.877,6.753],[-4.825,4.83]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.4,6.3,0.58],[7.2,9.11,0.58],[10.01,11.91,0.58],[12.81,14.71,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.35,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-120-amsterdam",
  name: "Stadhouderskade 120",
  description: "De gevel aan de waterzijde is circa 6,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_09-14-27_00183/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
