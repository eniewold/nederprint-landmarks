// Jacob van Lennepkade 147 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164002",
  origin: [119443.38,486262.57],
  groundHeight: 43.52,
  groundSamplePoints: [[-3.361,8.174],[-2.419,8.59],[-4.302,7.758],[-3.785,9.134]],
  groundNapM: 0.53,
  parts: [
  {
    vertices: [
      [2.003,-5.367,-0.55],
      [0.046,-6.126,-0.55],
      [-4.698,6.096,-0.55],
      [-1.06,7.508,-0.55],
      [-1.128,7.683,-0.55],
      [-0.933,7.76,-0.55],
      [5.002,-7.529,-0.55],
      [3.125,-8.257,-0.55],
      [4.046,-5.065,-0.55],
      [2.228,-5.945,-0.55],
      [-1.06,7.508,15.304],
      [-4.698,6.096,15.326],
      [-1.128,7.683,15.311],
      [-0.933,7.76,15.309],
      [4.046,-5.065,14.861],
      [4.046,-5.065,12.413],
      [0.046,-6.126,14.899],
      [2.003,-5.367,14.887],
      [5.002,-7.529,12.386],
      [2.228,-5.945,14.867],
      [2.228,-5.945,12.355],
      [3.125,-8.257,12.329],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [9,8,6],
      [6,7,9],
      [0,2,3],
      [8,3,5],
      [8,9,0],
      [8,0,3],
      [2,11,10],
      [10,3,2],
      [10,4,3],
      [4,10,12],
      [4,12,13],
      [13,5,4],
      [5,13,15],
      [15,8,5],
      [14,15,13],
      [17,1,0],
      [1,17,16],
      [16,2,1],
      [2,16,11],
      [8,15,18],
      [18,6,8],
      [19,20,15],
      [15,14,19],
      [21,9,7],
      [9,21,20],
      [20,0,9],
      [20,19,17],
      [0,20,17],
      [21,7,6],
      [6,18,21],
      [11,16,17],
      [13,12,10],
      [19,14,17],
      [10,11,17],
      [13,10,14],
      [10,17,14],
      [15,20,18],
      [21,18,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.932,7.771],[-4.698,6.107]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.2,0.72],[5.28,7.8,0.58],[8.7,11.21,0.58],[12.11,14.62,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.26,
    sill: true,
    ledge: 4.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-147-amsterdam",
  name: "Jacob van Lennepkade 147",
  description: "De gevel aan de waterzijde is circa 4,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00425/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
