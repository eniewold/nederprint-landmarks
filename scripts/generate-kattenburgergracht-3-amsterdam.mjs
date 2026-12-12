// Kattenburgergracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164986",
  origin: [122948.91,487095.61],
  groundHeight: 45.187,
  groundSamplePoints: [[-4.139,-7.34],[-2.805,-8.105],[-5.473,-6.576],[-4.661,-8.251]],
  groundNapM: 2.197,
  parts: [
  {
    vertices: [
      [-0.799,-7.687,-0.55],
      [-6.134,-4.629,-0.55],
      [-1.749,3.434,-0.55],
      [-1.683,3.397,-0.55],
      [0.711,7.669,-0.55],
      [6.088,4.755,-0.55],
      [4.78,2.395,-0.55],
      [4.977,2.281,-0.55],
      [4.78,2.395,12.868],
      [6.088,4.755,12.862],
      [4.977,2.281,12.866],
      [0.711,7.669,12.905],
      [-1.683,3.397,12.916],
      [-6.134,-4.629,12.936],
      [-0.799,-7.687,12.893],
      [-1.749,3.434,12.917],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [1,3,0],
      [4,6,3],
      [6,0,3],
      [5,9,6],
      [8,6,9],
      [6,8,10],
      [10,7,6],
      [11,4,3],
      [3,12,11],
      [4,11,9],
      [9,5,4],
      [14,1,0],
      [1,14,13],
      [2,15,12],
      [12,3,2],
      [15,2,1],
      [1,13,15],
      [7,10,0],
      [14,0,10],
      [15,13,12],
      [9,11,8],
      [14,10,8],
      [14,12,13],
      [12,8,11],
      [12,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.135,-4.64],[-0.8,-7.698]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,6.22,0.65],[7.23,9.22,0.65],[10.23,12.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.86,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgergracht-3-amsterdam",
  name: "Kattenburgergracht 3",
  description: "De gevel aan de waterzijde is circa 6,15 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01611/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
