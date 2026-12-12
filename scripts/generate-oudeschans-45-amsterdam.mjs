// Oudeschans 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182056",
  origin: [122105.15,487094.32],
  groundHeight: 44.623,
  groundSamplePoints: [[-3.205,4.775],[-1.472,5.941],[-4.938,3.61],[-3.791,5.647]],
  groundNapM: 1.633,
  parts: [
  {
    vertices: [
      [-5.918,1.31,-0.55],
      [1.016,5.972,-0.55],
      [5.926,-1.326,-0.55],
      [-1.008,-6.007,-0.55],
      [-5.87,1.343,-0.55],
      [2.502,3.763,-0.55],
      [3.124,2.838,-0.55],
      [1.304,-4.447,-0.55],
      [2.502,3.763,15.986],
      [1.016,5.972,12.451],
      [1.304,-4.447,15.967],
      [1.304,-4.447,14.811],
      [-1.519,-0.168,14.898],
      [-1.519,-0.168,16.018],
      [-5.918,1.31,12.243],
      [-1.008,-6.007,12.248],
      [-5.87,1.343,12.32],
      [5.926,-1.326,14.748],
      [3.124,2.838,14.834],
      [-2.027,0.602,16.027],
      [-2.027,0.602,15.851],
      [-2.006,0.705,15.929],
    ],
    faces: [
      [5,4,1],
      [4,5,6],
      [6,2,7],
      [4,3,0],
      [7,4,6],
      [3,4,7],
      [1,9,5],
      [8,5,9],
      [12,13,10],
      [10,11,12],
      [14,0,3],
      [3,15,14],
      [4,16,1],
      [9,1,16],
      [6,18,17],
      [17,2,6],
      [5,8,18],
      [18,6,5],
      [15,3,7],
      [11,10,15],
      [15,7,11],
      [17,7,2],
      [7,17,11],
      [20,21,19],
      [20,19,13],
      [13,12,20],
      [0,14,4],
      [16,4,14],
      [21,20,12],
      [18,8,21],
      [21,12,18],
      [11,17,18],
      [18,12,11],
      [8,9,21],
      [16,19,21],
      [16,21,9],
      [10,14,15],
      [14,10,13],
      [13,19,16],
      [14,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.015,5.986],[-5.918,1.324]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.07,0.72],[4.26,6.28,0.65],[7.29,9.32,0.65],[10.33,12.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.99,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudeschans-45-amsterdam",
  name: "Oudeschans 45",
  description: "De gevel aan de waterzijde is circa 8,35 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03906/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
