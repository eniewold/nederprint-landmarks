// Stettineiland 49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247625",
  origin: [120420.27,489704.34],
  groundHeight: 42.745,
  groundSamplePoints: [[3.23,2.698],[4.037,3.37]],
  groundNapM: -0.245,
  parts: [
  {
    vertices: [
      [-5.89,2.606,-0.55],
      [-1.505,6.274,-0.55],
      [5.891,-2.601,-0.55],
      [1.503,-6.263,-0.55],
      [-0.233,-4.18,-0.55],
      [3.906,-0.22,-0.55],
      [-3.379,-0.405,-0.55],
      [1.008,3.258,-0.55],
      [-5.89,2.606,11.232],
      [-3.379,-0.405,14.781],
      [1.008,3.258,14.783],
      [-1.505,6.274,11.23],
      [3.906,-0.22,10.741],
      [3.906,-0.22,7.954],
      [1.503,-6.263,7.993],
      [5.891,-2.601,7.87],
      [-0.233,-4.18,8.066],
      [-0.233,-4.18,10.392],
    ],
    faces: [
      [7,0,1],
      [4,5,2],
      [2,3,4],
      [0,7,6],
      [6,5,4],
      [5,6,7],
      [8,0,6],
      [6,9,8],
      [1,11,7],
      [10,7,11],
      [7,10,13],
      [13,5,7],
      [12,13,10],
      [0,8,11],
      [11,1,0],
      [15,3,2],
      [3,15,14],
      [14,4,3],
      [4,14,16],
      [16,6,4],
      [16,17,9],
      [6,16,9],
      [17,16,13],
      [13,12,17],
      [5,13,15],
      [15,2,5],
      [9,10,8],
      [11,8,10],
      [10,9,12],
      [17,12,9],
      [16,14,15],
      [15,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.505,6.271],[-5.889,2.604]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.62,0.65],[6.63,8.33,0.65],[9.34,11.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.67,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-49-amsterdam",
  name: "Stettineiland 49",
  description: "De gevel aan de waterzijde is circa 5,72 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00939/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
