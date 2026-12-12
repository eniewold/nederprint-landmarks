// Binnenkant 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164959",
  origin: [122250.75,487301.36],
  groundHeight: 44.905,
  groundSamplePoints: [[-4.072,-4.441],[-3.327,-5.124],[-4.817,-3.759],[-4.781,-5.216]],
  groundNapM: 1.915,
  parts: [
  {
    vertices: [
      [1.669,4.799,-0.55],
      [4.662,2.083,-0.55],
      [-1.67,-4.826,-0.55],
      [-4.649,-2.095,-0.55],
      [-0.691,-3.758,-0.55],
      [-3.396,-0.728,-0.55],
      [3.301,3.319,-0.55],
      [-3.396,-0.728,10.834],
      [-3.396,-0.728,13.426],
      [-2.427,-1.813,13.504],
      [-1.9,-2.403,13.547],
      [-1.9,-2.403,14.957],
      [4.662,2.083,11.642],
      [3.301,3.319,15.051],
      [-0.691,-3.758,13.644],
      [-0.691,-3.758,11.607],
      [-1.405,-2.957,13.587],
      [-4.649,-2.095,14.065],
      [-1.67,-4.826,14.143],
      [1.669,4.799,10.981],
    ],
    faces: [
      [3,4,2],
      [4,3,5],
      [5,0,6],
      [4,6,1],
      [4,5,6],
      [8,9,7],
      [10,11,9],
      [6,13,12],
      [12,1,6],
      [15,16,14],
      [11,10,16],
      [1,12,15],
      [15,4,1],
      [7,5,3],
      [7,17,8],
      [17,7,3],
      [17,3,2],
      [2,18,17],
      [0,19,6],
      [13,6,19],
      [7,0,5],
      [0,7,19],
      [15,14,18],
      [2,4,15],
      [15,18,2],
      [13,11,12],
      [15,12,16],
      [16,12,11],
      [13,7,9],
      [9,11,13],
      [7,13,19],
      [8,17,9],
      [14,16,18],
      [9,17,10],
      [10,18,16],
      [18,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.65,-2.081],[-1.67,-4.811]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.83,0.72],[4.91,7.11,0.58],[8.01,10.21,0.58],[11.11,13.31,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.95,
    sill: true,
    ledge: 4.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnenkant-50-amsterdam",
  name: "Binnenkant 50",
  description: "De gevel aan de waterzijde is circa 4,04 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03960/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
