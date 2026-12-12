// Johan Coltermanpad 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239334",
  origin: [115381.07,488172.69],
  groundHeight: 42.323,
  groundSamplePoints: [[-0.143,7.615],[-1.56,7.586],[1.273,7.644],[-0.165,8.665]],
  groundNapM: -0.667,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.945,6.212,-0.55],
      [2.72,6.328,-0.55],
      [2.979,-6.183,-0.55],
      [-2.723,-6.295,-0.55],
      [-2.767,-3.848,-0.55],
      [2.926,-3.628,-0.55],
      [-2.945,6.212,8.895],
      [-2.767,-3.848,3.092],
      [-2.767,-3.848,8.783],
      [2.926,-3.628,3.086],
      [2.926,-3.628,8.796],
      [-2.723,-6.295,3.158],
      [2.72,6.328,8.907],
      [2.979,-6.183,3.155],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [13,3,2],
      [3,13,11],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.717,6.324],[-2.948,6.207]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.57,0.65],[6.58,8.21,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.85,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-8-amsterdam",
  name: "Johan Coltermanpad 8",
  description: "De gevel aan de waterzijde is circa 5,67 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003849/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
