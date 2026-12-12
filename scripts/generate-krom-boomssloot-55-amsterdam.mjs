// Krom Boomssloot 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571629",
  origin: [121978.43,487140.06],
  groundHeight: 44.443,
  groundSamplePoints: [[-5.865,7.498],[-3.736,9.384],[-7.995,5.612],[-6.561,8.284]],
  groundNapM: 1.453,
  parts: [
  {
    vertices: [
      [-0.712,10.259,-0.55],
      [9.344,-3.375,-0.55],
      [0.541,-9.908,-0.55],
      [-9.229,2.714,-0.55],
      [-6.584,5.058,-0.55],
      [-2.571,8.612,-0.55],
      [0.233,8.978,-0.55],
      [-8.18,1.359,-0.55],
      [0.541,-9.908,17.208],
      [9.344,-3.375,17.222],
      [-8.18,1.359,17.092],
      [-6.584,5.058,13.963],
      [-9.229,2.714,13.894],
      [-6.584,5.058,17.08],
      [-6.083,3.254,17.093],
      [0.233,8.978,17.098],
      [-0.712,10.259,13.774],
      [-2.954,7.038,15.504],
      [-2.954,7.038,17.09],
      [-0.452,8.338,17.097],
      [-2.571,8.612,13.635],
      [-2.571,8.612,17.083],
    ],
    faces: [
      [5,0,6],
      [7,1,2],
      [7,3,4],
      [4,5,6],
      [4,1,7],
      [1,4,6],
      [8,2,1],
      [1,9,8],
      [10,7,2],
      [2,8,10],
      [3,12,4],
      [11,4,12],
      [13,11,14],
      [12,3,7],
      [7,10,12],
      [0,16,6],
      [15,6,16],
      [18,19,17],
      [20,21,17],
      [18,17,21],
      [6,15,1],
      [9,1,15],
      [5,20,0],
      [16,0,20],
      [11,13,21],
      [5,4,20],
      [11,21,20],
      [11,20,4],
      [14,11,10],
      [12,10,11],
      [19,15,16],
      [20,17,16],
      [19,16,17],
      [9,15,19],
      [10,8,14],
      [21,13,18],
      [9,19,18],
      [9,14,8],
      [14,18,13],
      [14,9,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.711,10.259],[-9.229,2.715]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.8,0.72],[3.99,5.77,0.65],[6.78,8.57,0.65],[9.58,11.36,0.65],[12.37,14.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.8,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "krom-boomssloot-55-amsterdam",
  name: "Krom Boomssloot 55",
  description: "De gevel aan de waterzijde is circa 11,38 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00883/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
