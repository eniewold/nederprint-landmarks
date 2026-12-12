// Lauriergracht 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174822",
  origin: [120440.99,487171.25],
  groundHeight: 43.637,
  groundSamplePoints: [[3.127,-7.42],[1.755,-8.001],[4.499,-6.838],[3.537,-8.387]],
  groundNapM: 0.647,
  parts: [
  {
    vertices: [
      [-5.347,5.003,-0.55],
      [0.145,7.314,-0.55],
      [5.081,-4.404,-0.55],
      [4.601,-4.4,-0.55],
      [4.935,-5.201,-0.55],
      [-0.142,-7.354,-0.55],
      [0.665,-7.011,-0.55],
      [-2.683,6.123,-0.55],
      [-5.347,5.003,15.996],
      [-0.142,-7.354,15.785],
      [0.665,-7.011,16.146],
      [0.145,7.314,15.99],
      [-2.683,6.123,17.188],
      [1.901,-4.383,16.568],
      [1.901,-4.383,17.068],
      [0.908,-4.376,16.697],
      [4.601,-4.4,16.094],
      [5.081,-4.404,15.921],
      [4.935,-5.201,15.996],
      [4.601,-4.4,16.216],
      [4.072,-4.397,16.285],
    ],
    faces: [
      [6,5,0],
      [3,1,2],
      [3,4,6],
      [6,0,7],
      [1,3,7],
      [3,6,7],
      [9,0,5],
      [0,9,8],
      [9,5,6],
      [6,10,9],
      [7,12,11],
      [11,1,7],
      [13,14,15],
      [17,3,2],
      [3,17,16],
      [16,19,18],
      [4,3,18],
      [16,18,3],
      [1,11,17],
      [17,2,1],
      [0,8,7],
      [12,7,8],
      [18,6,4],
      [6,18,10],
      [14,13,20],
      [16,20,19],
      [9,10,15],
      [12,8,15],
      [15,14,12],
      [9,15,8],
      [10,18,13],
      [13,15,10],
      [19,20,18],
      [13,18,20],
      [17,11,16],
      [20,16,11],
      [12,14,11],
      [20,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.143,-7.34],[5.343,-5.014]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.51,0.72],[4.59,6.63,0.58],[7.53,9.57,0.58],[10.47,12.51,0.58],[13.41,15.45,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.09,
    sill: true,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-106-amsterdam",
  name: "Lauriergracht 106",
  description: "De gevel aan de waterzijde is circa 5,96 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01707/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
