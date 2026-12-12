// Ceintuurbaan 186 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164821",
  origin: [120915.07,485020.62],
  groundHeight: 44.119,
  groundSamplePoints: [[-4.895,-0.708],[-4.992,-3.486],[-4.797,2.069],[-5.944,-0.671]],
  groundNapM: 1.129,
  parts: [
  {
    vertices: [
      [-3.74,-6.326,-0.55],
      [-3.351,4.785,-0.55],
      [-2.342,6.016,-0.55],
      [2.149,6.959,-0.55],
      [4.702,-4.628,-0.55],
      [-3.67,-6.345,-0.55],
      [-2.83,-6.173,-0.55],
      [-2.506,5.815,-0.55],
      [2.324,6.162,-0.55],
      [-3.67,-6.345,13.525],
      [-2.83,-6.173,15.752],
      [-3.74,-6.326,13.335],
      [-2.506,5.815,15.251],
      [-2.506,5.815,13.824],
      [-3.351,4.785,13.107],
      [-2.342,6.016,13.412],
      [2.149,6.959,13.49],
      [-2.258,5.834,15.912],
      [-2.258,5.834,13.914],
      [2.324,6.162,15.575],
      [4.702,-4.628,15.56],
      [2.324,6.162,15.786],
    ],
    faces: [
      [6,5,0],
      [8,1,7],
      [8,2,3],
      [1,4,6],
      [1,6,0],
      [2,8,7],
      [1,8,4],
      [9,5,6],
      [6,10,9],
      [11,0,5],
      [5,9,11],
      [14,7,1],
      [13,14,12],
      [7,14,13],
      [15,2,7],
      [7,13,15],
      [2,15,3],
      [16,3,15],
      [14,1,0],
      [0,11,14],
      [13,12,18],
      [17,18,12],
      [3,16,8],
      [19,8,16],
      [19,21,20],
      [4,8,20],
      [19,20,8],
      [20,6,4],
      [6,20,10],
      [18,17,19],
      [21,19,17],
      [15,13,18],
      [19,16,18],
      [15,18,16],
      [14,17,12],
      [9,14,11],
      [14,9,10],
      [17,14,10],
      [20,21,17],
      [17,10,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.351,4.8],[-3.74,-6.311]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.01,0.72],[5.09,7.42,0.58],[8.32,10.65,0.58],[11.55,13.89,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.53,
    sill: true,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "ceintuurbaan-186-amsterdam",
  name: "Ceintuurbaan 186",
  description: "De gevel aan de waterzijde is circa 11,12 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_12-19-22_01484/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
