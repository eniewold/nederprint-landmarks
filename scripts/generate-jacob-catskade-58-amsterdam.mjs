// Jacob Catskade 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165563",
  origin: [120234.59,488313.02],
  groundHeight: 43.537,
  groundSamplePoints: [[2.243,-5.835],[3.41,-5.387],[1.076,-6.283],[2.619,-6.816]],
  groundNapM: 0.547,
  parts: [
  {
    vertices: [
      [-4.087,3.679,-0.55],
      [0.581,5.47,-0.55],
      [4.093,-3.679,-0.55],
      [-0.575,-5.47,-0.55],
      [3.242,-1.463,-0.55],
      [-1.584,-2.842,-0.55],
      [0.581,5.47,14.847],
      [-4.087,3.679,15.028],
      [-1.584,-2.842,15.291],
      [-1.584,-2.842,15.771],
      [3.242,-1.463,15.265],
      [3.242,-1.463,15.638],
      [-0.575,-5.47,15.24],
      [4.093,-3.679,15.222],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [8,9,7],
      [7,5,8],
      [11,8,10],
      [8,11,9],
      [1,6,4],
      [10,4,6],
      [11,10,6],
      [12,5,3],
      [5,12,8],
      [13,3,2],
      [3,13,12],
      [4,10,13],
      [13,2,4],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.575,-5.471],[4.093,-3.679]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.19,0.72],[5.27,7.76,0.58],[8.66,11.16,0.58],[12.06,14.56,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.2,
    sill: true,
    ledge: 4.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-58-amsterdam",
  name: "Jacob Catskade 58",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02076/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
