// Jacob van Lennepkade 219 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159311",
  origin: [119206.12,486173.05],
  groundHeight: 43.494,
  groundSamplePoints: [[-2.574,6.441],[-1.428,6.887],[-3.72,5.995],[-2.955,7.42]],
  groundNapM: 0.504,
  parts: [
  {
    vertices: [
      [-0.385,-5.966,-0.55],
      [-4.376,4.279,-0.55],
      [0.209,6.063,-0.55],
      [2.852,-0.727,-0.55],
      [3.196,-0.592,-0.55],
      [4.521,-4.055,-0.55],
      [0.564,5.151,-0.55],
      [-4.011,3.34,-0.55],
      [4.521,-4.055,16.458],
      [3.196,-0.592,16.594],
      [-4.011,3.34,16.911],
      [-0.385,-5.966,16.546],
      [-4.376,4.279,14.086],
      [0.209,6.063,14.087],
      [2.852,-0.727,16.6],
      [0.564,5.151,16.831],
      [-1.657,5.239,16.897],
      [-1.657,5.239,14.345],
      [-2.799,3.82,16.89],
      [-1.27,5.208,16.885],
      [-1.27,5.208,14.819],
      [-0.729,4.639,16.853],
    ],
    faces: [
      [7,6,3],
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [0,3,5],
      [1,6,7],
      [4,9,8],
      [8,5,4],
      [11,7,0],
      [7,11,10],
      [12,1,7],
      [7,10,12],
      [1,12,2],
      [13,2,12],
      [8,0,5],
      [0,8,11],
      [6,15,14],
      [14,3,6],
      [3,14,9],
      [9,4,3],
      [2,13,6],
      [15,6,13],
      [16,17,18],
      [17,16,20],
      [19,20,16],
      [19,21,20],
      [14,15,21],
      [8,9,14],
      [10,11,14],
      [19,16,21],
      [14,21,18],
      [8,14,11],
      [18,21,16],
      [18,10,14],
      [10,18,12],
      [21,15,20],
      [17,12,18],
      [13,20,15],
      [13,12,17],
      [17,20,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.208,6.075],[-4.377,4.291]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.69,3.09,0.72],[3.85,5.77,0.65],[6.78,8.71,0.65],[9.72,11.64,0.65],[12.65,14.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.5,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-219-amsterdam",
  name: "Jacob van Lennepkade 219",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00494/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
