// Stettineiland 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247629",
  origin: [120397.16,489687.47],
  groundHeight: 43.248,
  groundSamplePoints: [[4.682,4.084],[5.487,4.758]],
  groundNapM: 0.258,
  parts: [
  {
    vertices: [
      [-6.036,0.029,-0.55],
      [1.232,6.106,-0.55],
      [6.061,0.335,-0.55],
      [-0.181,-4.874,-0.55],
      [0.806,-6.055,-0.55],
      [-0.234,-6.934,-0.55],
      [-3.507,-3.008,-0.55],
      [-0.081,-4.791,-0.55],
      [3.743,3.106,-0.55],
      [-6.036,0.029,9.476],
      [-3.507,-3.008,13.095],
      [-2.343,-2.025,15.081],
      [-2.343,-2.025,13.092],
      [-3.507,-3.008,14.238],
      [-0.234,-6.934,14.441],
      [0.806,-6.055,15.195],
      [-0.181,-4.874,15.132],
      [3.743,3.106,13.076],
      [1.232,6.106,9.492],
      [6.061,0.335,9.81],
      [-0.081,-4.791,9.862],
      [-0.081,-4.791,15.205],
    ],
    faces: [
      [8,2,7],
      [3,4,5],
      [8,6,0],
      [0,1,8],
      [6,7,3],
      [6,3,5],
      [6,8,7],
      [9,0,6],
      [6,10,9],
      [10,13,12],
      [11,12,13],
      [14,5,4],
      [4,15,14],
      [3,16,4],
      [15,4,16],
      [1,18,8],
      [17,8,18],
      [0,9,1],
      [18,1,9],
      [8,17,19],
      [19,2,8],
      [19,7,2],
      [7,19,20],
      [10,6,5],
      [10,14,13],
      [14,10,5],
      [12,11,21],
      [21,20,12],
      [20,3,7],
      [20,21,16],
      [3,20,16],
      [12,17,18],
      [9,10,12],
      [12,18,9],
      [19,17,12],
      [12,20,19],
      [14,15,16],
      [11,13,16],
      [16,21,11],
      [14,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.232,6.103],[-6.036,0.025]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.28,0.65],[7.29,9.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.93,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-41-amsterdam",
  name: "Stettineiland 41",
  description: "De gevel aan de waterzijde is circa 9,47 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00934/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
