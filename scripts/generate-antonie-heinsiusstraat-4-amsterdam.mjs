// Antonie Heinsiusstraat 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012113455",
  origin: [120179.5,488206.58],
  groundHeight: 43.532,
  groundSamplePoints: [[-3.894,7.548],[-7.358,5.713],[-0.43,9.384],[-4.386,8.476]],
  groundNapM: 0.542,
  parts: [
  {
    vertices: [
      [-0.364,-8.089,-0.55],
      [-4.041,-9.907,-0.55],
      [-10.191,2.686,-0.55],
      [-7.313,4.103,-0.55],
      [-4.458,5.564,-0.55],
      [-1.624,7.069,-0.55],
      [0.149,8.037,-0.55],
      [3.666,10.027,-0.55],
      [10.304,-2.316,-0.55],
      [6.889,-4.25,-0.55],
      [3.281,-6.203,-0.55],
      [-1.624,7.069,14.919],
      [-4.458,5.564,14.916],
      [-7.313,4.103,14.913],
      [-4.041,-9.907,14.914],
      [-0.364,-8.089,14.918],
      [-10.191,2.686,14.91],
      [0.149,8.037,14.921],
      [3.281,-6.203,14.922],
      [6.889,-4.25,14.926],
      [10.304,-2.316,14.93],
      [3.666,10.027,14.925],
    ],
    faces: [
      [3,1,2],
      [6,7,8],
      [4,0,3],
      [1,3,0],
      [9,6,8],
      [0,4,10],
      [6,9,5],
      [5,10,4],
      [10,5,9],
      [3,13,4],
      [12,4,13],
      [14,1,0],
      [0,15,14],
      [4,12,5],
      [11,5,12],
      [2,16,3],
      [13,3,16],
      [16,2,1],
      [1,14,16],
      [5,11,6],
      [17,6,11],
      [15,0,10],
      [10,18,15],
      [19,9,8],
      [8,20,19],
      [18,10,9],
      [9,19,18],
      [7,21,8],
      [20,8,21],
      [6,17,7],
      [21,7,17],
      [19,20,17],
      [15,13,14],
      [16,14,13],
      [21,17,20],
      [13,15,12],
      [19,17,11],
      [18,12,15],
      [19,11,18],
      [12,18,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.666,10.026],[-10.19,2.685]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.81,0.72],[4.0,5.8,0.65],[6.81,8.61,0.65],[9.62,11.42,0.65],[12.43,14.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.87,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "antonie-heinsiusstraat-4-amsterdam",
  name: "Antonie Heinsiusstraat 4",
  description: "De gevel aan de waterzijde is circa 15,68 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/27/TMX7316010203-002635/pano_0003_000003/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
