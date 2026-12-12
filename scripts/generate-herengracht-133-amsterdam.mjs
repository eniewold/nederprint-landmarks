// Herengracht 133 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176003",
  origin: [121082.26,487635.33],
  groundHeight: 43.634,
  groundSamplePoints: [[-6.465,4.327],[-5.76,5.562],[-7.169,3.093],[-7.376,4.848]],
  groundNapM: 0.644,
  parts: [
  {
    vertices: [
      [-3.883,6.133,-0.55],
      [6.87,-1.233,-0.55],
      [3.6,-6.048,-0.55],
      [-6.7,1.196,-0.55],
      [1.784,2.252,-0.55],
      [-4.714,4.677,-0.55],
      [3.6,-6.048,15.294],
      [6.87,-1.233,15.307],
      [1.784,2.252,12.592],
      [1.784,2.252,15.347],
      [1.068,0.938,12.555],
      [1.068,0.938,15.342],
      [-6.7,1.196,15.376],
      [-4.714,4.677,15.386],
      [-4.714,4.677,12.61],
      [-3.883,6.133,12.651],
    ],
    faces: [
      [4,1,2],
      [4,3,5],
      [5,0,4],
      [3,4,2],
      [1,7,6],
      [6,2,1],
      [8,9,7],
      [1,4,8],
      [8,7,1],
      [11,8,10],
      [8,11,9],
      [6,3,2],
      [3,6,12],
      [14,5,3],
      [14,12,13],
      [12,14,3],
      [14,0,5],
      [0,14,15],
      [0,15,8],
      [8,4,0],
      [14,13,11],
      [11,10,14],
      [7,9,11],
      [12,6,11],
      [11,13,12],
      [7,11,6],
      [8,15,14],
      [14,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.883,6.127],[-6.701,1.189]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.72,3.16,0.72],[4.44,6.36,0.65],[7.37,9.3,0.65],[10.31,12.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.6,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-133-amsterdam",
  name: "Herengracht 133",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00787/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
