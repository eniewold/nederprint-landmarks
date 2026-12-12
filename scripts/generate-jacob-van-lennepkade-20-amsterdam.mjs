// Jacob van Lennepkade 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157674",
  origin: [120159.07,486637.21],
  groundHeight: 43.781,
  groundSamplePoints: [[1.874,-5.338],[2.962,-4.831],[0.786,-5.845],[2.317,-6.29]],
  groundNapM: 0.791,
  parts: [
  {
    vertices: [
      [-0.871,-5.133,-0.55],
      [-4.567,2.46,-0.55],
      [1.297,4.997,-0.55],
      [3.981,-1.413,-0.55],
      [3.481,-3.103,-0.55],
      [3.91,-1.654,-0.55],
      [-1.942,-2.934,-0.55],
      [0.623,4.705,-0.55],
      [3.91,-1.654,14.325],
      [3.981,-1.413,14.057],
      [3.91,-1.654,15.956],
      [3.811,-1.462,14.347],
      [3.811,-1.462,16.043],
      [0.623,4.705,15.06],
      [0.623,4.705,15.863],
      [1.297,4.997,13.85],
      [-0.871,-5.133,15.369],
      [3.481,-3.103,15.474],
      [-4.567,2.46,16.198],
      [-1.942,-2.934,16.364],
    ],
    faces: [
      [6,5,4],
      [4,0,6],
      [6,1,7],
      [7,2,3],
      [5,6,3],
      [6,7,3],
      [3,9,5],
      [8,5,9],
      [11,12,10],
      [10,8,11],
      [13,14,12],
      [12,11,13],
      [7,13,15],
      [15,2,7],
      [16,0,4],
      [4,17,16],
      [1,18,13],
      [13,7,1],
      [14,13,18],
      [18,1,6],
      [6,19,18],
      [8,10,17],
      [4,5,8],
      [8,17,4],
      [16,6,0],
      [6,16,19],
      [2,15,3],
      [9,3,15],
      [17,10,12],
      [19,16,17],
      [17,12,19],
      [11,8,9],
      [15,13,9],
      [11,9,13],
      [14,18,19],
      [19,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.873,-5.129],[3.48,-3.1]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.4,0.58],[7.3,9.24,0.58],[10.14,12.09,0.58],[12.99,14.93,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.57,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-20-amsterdam",
  name: "Jacob van Lennepkade 20",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01511/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
