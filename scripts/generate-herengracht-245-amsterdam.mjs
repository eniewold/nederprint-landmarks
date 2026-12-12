// Herengracht 245 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177515",
  origin: [120963.57,487263.95],
  groundHeight: 44.519,
  groundSamplePoints: [[-4.653,0.474],[-4.715,-0.748],[-4.591,1.696],[-5.701,0.527]],
  groundNapM: 1.529,
  parts: [
  {
    vertices: [
      [-3.428,-2.025,-0.55],
      [-3.18,2.863,-0.55],
      [3.603,1.914,-0.55],
      [3.047,-2.788,-0.55],
      [3.395,0.162,-0.55],
      [-3.319,0.122,-0.55],
      [-3.199,2.483,-0.55],
      [-3.199,2.483,11.921],
      [-3.319,0.122,11.908],
      [-3.18,2.863,11.598],
      [-3.199,2.483,12.201],
      [3.047,-2.788,10.621],
      [3.395,0.162,14.766],
      [3.603,1.914,11.975],
      [-3.428,-2.025,10.442],
      [-3.103,-0.03,13.262],
      [-3.103,-0.03,12.282],
      [-3.319,0.122,13.431],
      [-1.693,0.815,14.7],
      [-1.693,0.815,14.579],
      [-1.657,0.77,14.644],
      [-3.033,2.466,12.2],
    ],
    faces: [
      [5,3,0],
      [4,6,2],
      [6,1,2],
      [3,5,4],
      [6,4,5],
      [8,6,5],
      [6,8,7],
      [9,1,6],
      [7,10,9],
      [9,6,7],
      [4,12,11],
      [11,3,4],
      [1,9,2],
      [13,2,9],
      [14,0,3],
      [3,11,14],
      [2,13,4],
      [12,4,13],
      [8,17,16],
      [15,16,17],
      [16,15,19],
      [18,19,15],
      [18,20,19],
      [10,7,21],
      [14,5,0],
      [8,14,17],
      [5,14,8],
      [13,9,21],
      [20,12,19],
      [10,21,9],
      [13,19,12],
      [13,21,19],
      [21,7,8],
      [21,16,19],
      [16,21,8],
      [20,11,12],
      [20,18,15],
      [15,17,14],
      [15,11,20],
      [11,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.18,2.849],[-3.429,-2.039]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,2.72,0.72],[3.8,5.04,0.58],[5.94,7.19,0.58],[8.09,9.33,0.58],[10.23,11.47,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.83,
    sill: true,
    ledge: 2.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-245-amsterdam",
  name: "Herengracht 245",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01513/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
