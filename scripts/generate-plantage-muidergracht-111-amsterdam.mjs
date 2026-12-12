// Plantage Muidergracht 111 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181426",
  origin: [122870.68,486345.16],
  groundHeight: 43.564,
  groundSamplePoints: [[-2.365,-4.178],[-1.492,-4.675],[-3.237,-3.68],[-2.885,-5.09]],
  groundNapM: 0.574,
  parts: [
  {
    vertices: [
      [0.047,-4.001,-0.55],
      [-3.444,-2.011,-0.55],
      [0.008,4.052,-0.55],
      [3.42,1.924,-0.55],
      [0.138,-2.096,11.109],
      [0.138,-2.096,9.116],
      [-0.944,-1.872,9.049],
      [-0.944,-1.872,9.902],
      [0.008,4.052,8.644],
      [-3.444,-2.011,8.945],
      [0.047,-4.001,9.256],
      [3.42,1.924,8.962],
      [-1.101,-2.71,9.106],
      [-1.101,-2.71,10.279],
      [-0.402,-3.27,11.323],
      [-0.402,-3.27,9.18],
      [-0.658,-3.17,9.161],
      [-0.658,-3.17,11.008],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [6,7,5],
      [4,5,7],
      [8,2,1],
      [1,9,8],
      [3,11,0],
      [10,0,11],
      [2,8,3],
      [11,3,8],
      [9,1,0],
      [0,10,9],
      [7,6,12],
      [12,13,7],
      [5,4,15],
      [14,15,4],
      [13,12,16],
      [16,17,13],
      [17,16,15],
      [15,14,17],
      [16,12,9],
      [9,12,6],
      [11,8,5],
      [16,9,10],
      [9,6,8],
      [15,16,10],
      [6,5,8],
      [15,10,5],
      [11,5,10],
      [7,13,4],
      [14,4,17],
      [17,4,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.441,-2.01],[0.049,-4.0]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.77,0.72],[3.96,5.64,0.65],[6.65,8.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.96,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-111-amsterdam",
  name: "Plantage Muidergracht 111",
  description: "De gevel aan de waterzijde is circa 4,02 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01670/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
