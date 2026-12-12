// Plantage Muidergracht 105 · pand 244846 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244846",
  origin: [122856.96,486354.91],
  groundHeight: 43.569,
  groundSamplePoints: [[-3.014,-5.723],[-1.023,-6.808],[-5.005,-4.638],[-3.516,-6.645]],
  groundNapM: 0.579,
  parts: [
  {
    vertices: [
      [-5.926,-1.657,-0.55],
      [-0.127,8.023,-0.55],
      [2.215,6.621,-0.55],
      [0.855,4.35,-0.55],
      [6.224,1.132,-0.55],
      [1.612,-6.709,-0.55],
      [-6.215,-2.443,-0.55],
      [-5.801,-1.723,-0.55],
      [-2.341,4.327,-0.55],
      [5.535,-0.04,-0.55],
      [5.535,-0.04,3.605],
      [6.224,1.132,3.6],
      [1.612,-6.709,10.051],
      [5.535,-0.04,9.93],
      [-5.926,-1.657,9.99],
      [-5.801,-1.723,9.991],
      [-2.341,4.327,9.882],
      [-2.341,4.327,3.591],
      [0.855,4.35,3.59],
      [2.215,6.621,3.58],
      [-0.127,8.023,3.575],
      [-6.215,-2.443,10.004],
    ],
    faces: [
      [3,1,2],
      [3,4,9],
      [7,5,6],
      [7,0,8],
      [1,3,8],
      [5,3,9],
      [7,8,3],
      [5,7,3],
      [4,11,9],
      [10,9,11],
      [10,13,12],
      [5,9,10],
      [10,12,5],
      [14,0,7],
      [7,15,14],
      [17,8,0],
      [17,14,16],
      [14,17,0],
      [2,19,3],
      [18,3,19],
      [1,20,2],
      [19,2,20],
      [3,18,4],
      [11,4,18],
      [21,6,5],
      [5,12,21],
      [15,7,6],
      [6,21,15],
      [20,1,8],
      [8,17,20],
      [17,16,10],
      [13,10,16],
      [21,12,15],
      [16,14,15],
      [13,15,12],
      [13,16,15],
      [19,20,18],
      [10,11,18],
      [17,18,20],
      [17,10,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.35,-2.368],[1.614,-6.708]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.11,0.72],[4.3,6.31,0.65],[7.32,9.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.97,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-105-12244846-amsterdam",
  name: "Plantage Muidergracht 105 · pand 244846",
  description: "De gevel aan de waterzijde is circa 9,07 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01667/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
