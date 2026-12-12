// Pampuslaan 27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012076729",
  origin: [129078.15,484974.11],
  groundHeight: 46.682,
  groundSamplePoints: [[-6.821,-8.69],[-7.429,-8.157],[-6.213,-9.223],[-7.513,-9.479]],
  groundNapM: 3.692,
  parts: [
  {
    vertices: [
      [-1.095,-3.556,-0.55],
      [-5.593,5.347,-0.55],
      [0.997,8.649,-0.55],
      [6.634,-2.512,-0.55],
      [-4.966,-8.526,-0.55],
      [-7.146,-6.612,-0.55],
      [6.634,-2.512,18.839],
      [0.997,8.649,18.832],
      [-5.593,5.347,18.857],
      [-1.095,-3.556,18.863],
      [-7.146,-6.612,18.885],
      [-4.966,-8.526,18.883],
    ],
    faces: [
      [0,1,2],
      [0,4,5],
      [0,2,3],
      [4,0,3],
      [2,7,3],
      [6,3,7],
      [8,1,0],
      [0,9,8],
      [1,8,7],
      [7,2,1],
      [5,10,9],
      [9,0,5],
      [11,5,4],
      [5,11,10],
      [6,4,3],
      [4,6,11],
      [9,10,11],
      [7,8,9],
      [9,11,6],
      [6,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.146,-6.609],[-4.715,-8.742]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.99,0.72],[4.18,6.18,0.65],[7.19,9.18,0.65],[10.19,12.19,0.65],[13.2,15.2,0.65],[16.21,18.2,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.84,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "pampuslaan-27-amsterdam",
  name: "Pampuslaan 27",
  description: "De gevel aan de waterzijde is circa 3,23 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00403/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
