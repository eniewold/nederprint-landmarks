// Keizersgracht 559 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167900",
  origin: [121151.41,486398.24],
  groundHeight: 44.155,
  groundSamplePoints: [[-1.654,-7.679],[-2.793,-7.438],[-1.872,-8.706],[-0.733,-8.948]],
  groundNapM: 1.165,
  parts: [
  {
    vertices: [
      [0.905,-6.835,-0.55],
      [-3.65,-5.871,-0.55],
      [-0.876,6.873,-0.55],
      [3.657,5.849,-0.55],
      [1.627,6.307,-0.55],
      [-1.29,-6.371,-0.55],
      [-2.218,-6.173,-0.55],
      [-1.317,4.85,-0.55],
      [-0.332,4.524,11.585],
      [-0.332,4.524,12.36],
      [-0.097,3.356,12.429],
      [-0.876,6.873,9.764],
      [-1.317,4.85,9.801],
      [-1.317,4.85,12.234],
      [0.905,-6.835,12.427],
      [3.657,5.849,12.392],
      [-3.65,-5.871,12.348],
      [-2.218,-6.173,12.526],
      [-1.29,-6.371,12.478],
      [-1.29,-6.371,14.164],
      [1.627,6.307,14.198],
      [1.627,6.307,12.438],
    ],
    faces: [
      [7,3,0],
      [7,5,6],
      [6,1,7],
      [7,2,4],
      [7,0,5],
      [3,7,4],
      [9,10,8],
      [11,2,7],
      [7,12,11],
      [12,13,8],
      [9,8,13],
      [3,15,0],
      [14,0,15],
      [12,7,1],
      [12,16,13],
      [16,12,1],
      [16,1,6],
      [6,17,16],
      [18,6,5],
      [18,19,17],
      [6,18,17],
      [14,5,0],
      [5,14,18],
      [2,11,4],
      [21,4,11],
      [20,21,11],
      [4,21,15],
      [15,3,4],
      [21,20,18],
      [19,18,20],
      [13,16,10],
      [10,9,13],
      [17,10,16],
      [8,11,12],
      [10,17,19],
      [11,8,20],
      [10,19,20],
      [20,8,10],
      [14,15,21],
      [21,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.652,-5.876],[0.903,-6.841]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.34,0.72],[4.42,6.27,0.58],[7.17,9.01,0.58],[9.91,11.76,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.4,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-559-amsterdam",
  name: "Keizersgracht 559",
  description: "De gevel aan de waterzijde is circa 4,66 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00387/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
