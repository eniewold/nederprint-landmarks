// Da Costakade 51 · pand 157746 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157746",
  origin: [119957.68,487169.91],
  groundHeight: 45.059,
  groundSamplePoints: [[-2.451,6.928],[-1.001,7.441],[-3.9,6.416],[-2.801,7.918]],
  groundNapM: 2.069,
  parts: [
  {
    vertices: [
      [4.902,-4.637,-0.55],
      [-0.897,-6.687,-0.55],
      [-4.9,4.627,-0.55],
      [0.9,6.678,-0.55],
      [1.311,5.517,-0.55],
      [-2.771,5.38,-0.55],
      [-1.07,5.982,-0.55],
      [0.9,6.678,13.206],
      [-1.07,5.982,13.228],
      [1.311,5.517,15.952],
      [-4.9,4.627,15.899],
      [-0.897,-6.687,16.282],
      [4.902,-4.637,16.296],
      [-2.771,5.38,15.904],
      [-1.371,4.94,14.17],
      [-1.371,4.94,15.199],
      [-1.144,5.727,13.71],
      [-1.07,5.982,13.56],
      [-1.371,4.94,15.935],
      [0.227,5.14,15.949],
      [-2.688,4.775,15.923],
    ],
    faces: [
      [4,0,1],
      [1,2,5],
      [4,6,3],
      [5,4,1],
      [4,5,6],
      [6,8,7],
      [7,3,6],
      [3,7,4],
      [9,4,7],
      [10,2,1],
      [1,11,10],
      [11,1,0],
      [0,12,11],
      [2,10,5],
      [13,5,10],
      [14,15,16],
      [17,16,8],
      [5,13,8],
      [8,6,5],
      [17,8,13],
      [4,9,0],
      [12,0,9],
      [18,19,15],
      [15,14,20],
      [20,18,15],
      [8,16,7],
      [9,7,19],
      [15,19,16],
      [16,19,7],
      [12,9,19],
      [10,11,20],
      [20,13,10],
      [12,19,11],
      [20,11,18],
      [18,11,19],
      [17,13,16],
      [20,14,13],
      [16,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.899,6.681],[-4.9,4.63]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,2.99,0.72],[4.18,5.87,0.65],[6.88,8.58,0.65],[9.59,11.29,0.65],[12.3,13.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.35,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-51-12157746-amsterdam",
  name: "Da Costakade 51 · pand 157746",
  description: "De gevel aan de waterzijde is circa 6,15 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00478/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
