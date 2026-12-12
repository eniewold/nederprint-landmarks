// Hobbemakade 85 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157146",
  origin: [120847.09,485088.3],
  groundHeight: 43.861,
  groundSamplePoints: [[7.977,-0.665],[8.026,0.856],[7.928,-2.186],[9.026,-0.699]],
  groundNapM: 0.871,
  parts: [
  {
    vertices: [
      [6.725,2.408,-0.55],
      [6.529,-3.677,-0.55],
      [-6.095,-2.506,-0.55],
      [-6.035,0.523,-0.55],
      [-7.425,0.701,-0.55],
      [-7.367,3.427,-0.55],
      [-5.987,3.301,-0.55],
      [-6.178,0.541,-0.55],
      [-5.514,3.268,-0.55],
      [-5.987,3.301,14.541],
      [-7.367,3.427,14.296],
      [-5.514,3.268,14.625],
      [-7.425,0.701,14.302],
      [-6.178,0.541,14.524],
      [-6.035,0.523,17.219],
      [-6.095,-2.506,17.201],
      [6.529,-3.677,16.911],
      [-5.528,2.986,17.224],
      [-5.528,2.986,14.625],
      [-6.178,0.541,17.223],
      [6.725,2.408,16.945],
      [-5.514,3.268,17.225],
    ],
    faces: [
      [6,4,5],
      [3,8,0],
      [3,1,2],
      [4,6,7],
      [1,3,0],
      [7,6,3],
      [8,3,6],
      [5,10,6],
      [9,6,10],
      [6,9,8],
      [11,8,9],
      [12,4,7],
      [7,13,12],
      [10,5,4],
      [4,12,10],
      [15,3,2],
      [3,15,14],
      [16,2,1],
      [2,16,15],
      [19,18,13],
      [18,19,17],
      [0,20,16],
      [16,1,0],
      [17,11,18],
      [11,17,21],
      [11,21,20],
      [0,8,11],
      [11,20,0],
      [13,7,3],
      [13,14,19],
      [14,13,3],
      [12,13,9],
      [9,10,12],
      [18,11,9],
      [18,9,13],
      [20,21,17],
      [15,16,14],
      [17,19,14],
      [20,14,16],
      [17,14,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.529,-3.663],[6.726,2.421]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.32,0.72],[5.28,8.28,0.65],[8.96,11.96,0.65],[12.97,15.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.89,
    sill: false,
    ledge: 4.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-85-amsterdam",
  name: "Hobbemakade 85",
  description: "De gevel aan de waterzijde is circa 6,09 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-59-09_00552/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
