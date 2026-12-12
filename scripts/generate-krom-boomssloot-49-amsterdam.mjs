// Krom Boomssloot 49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182693",
  origin: [121987.86,487161.88],
  groundHeight: 44.733,
  groundSamplePoints: [[-6.268,5.436],[-6.815,3.634],[-5.72,7.239],[-7.272,5.742]],
  groundNapM: 1.743,
  parts: [
  {
    vertices: [
      [-6.072,1.439,-0.55],
      [-3.882,8.649,-0.55],
      [7.71,-1.971,-0.55],
      [0.66,-7.78,-0.55],
      [4.144,-4.909,-0.55],
      [-4.264,-1.037,-0.55],
      [-4.95,5.131,-0.55],
      [5.007,-4.198,-0.55],
      [0.66,-7.78,15.048],
      [4.144,-4.909,16.581],
      [7.71,-1.971,13.128],
      [-3.882,8.649,13.319],
      [-4.95,5.131,18.197],
      [-6.072,1.439,12.975],
      [5.007,-4.198,18.257],
      [-4.264,-1.037,15.178],
      [-4.264,-1.037,12.126],
      [-2.811,0.732,15.577],
      [-2.811,0.732,15.939],
      [-2.425,0.805,16.057],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [6,1,2],
      [5,7,4],
      [2,5,6],
      [5,2,7],
      [8,3,4],
      [4,9,8],
      [1,11,10],
      [10,2,1],
      [11,1,6],
      [6,12,11],
      [13,6,0],
      [6,13,12],
      [10,7,2],
      [7,10,14],
      [9,4,7],
      [7,14,9],
      [16,5,3],
      [16,8,15],
      [8,16,3],
      [18,19,17],
      [15,17,16],
      [17,15,18],
      [16,0,5],
      [0,16,13],
      [9,19,8],
      [15,8,19],
      [18,15,19],
      [17,13,16],
      [19,9,14],
      [13,17,12],
      [19,14,12],
      [12,17,19],
      [10,11,14],
      [12,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.881,8.649],[-6.071,1.439]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.6,0.65],[6.61,8.32,0.65],[9.33,11.03,0.65],[12.04,13.74,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 14.38,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "krom-boomssloot-49-amsterdam",
  name: "Krom Boomssloot 49",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00887/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
