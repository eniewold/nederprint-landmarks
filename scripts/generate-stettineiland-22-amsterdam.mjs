// Stettineiland 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247672",
  origin: [120369.52,489633.66],
  groundHeight: 42.637,
  groundSamplePoints: [[-2.996,-2.267],[-3.801,-2.941]],
  groundNapM: -0.353,
  parts: [
  {
    vertices: [
      [1.735,-5.809,-0.55],
      [-5.658,3.015,-0.55],
      [-5.385,3.246,-0.55],
      [-5.124,2.932,-0.55],
      [-1.689,5.792,-0.55],
      [5.417,-2.731,-0.55],
      [-3.307,0.21,-0.55],
      [0.268,3.447,-0.55],
      [2.807,0.399,-0.55],
      [-0.88,-2.688,-0.55],
      [-5.124,2.932,8.118],
      [-5.385,3.246,8.122],
      [-1.689,5.792,8.149],
      [-5.658,3.015,8.12],
      [0.268,3.447,10.091],
      [0.268,3.447,8.117],
      [-3.307,0.21,8.081],
      [-3.307,0.21,10.32],
      [2.807,0.399,13.643],
      [1.735,-5.809,10.003],
      [5.417,-2.731,9.936],
      [-0.88,-2.688,13.707],
    ],
    faces: [
      [6,7,8],
      [9,5,0],
      [8,9,6],
      [3,1,2],
      [7,3,4],
      [5,9,8],
      [1,3,6],
      [7,6,3],
      [2,11,10],
      [10,3,2],
      [3,10,4],
      [12,4,10],
      [1,13,2],
      [11,2,13],
      [16,17,14],
      [14,15,16],
      [15,14,18],
      [8,7,15],
      [15,18,8],
      [20,0,5],
      [0,20,19],
      [19,9,0],
      [9,19,21],
      [8,18,20],
      [20,5,8],
      [16,1,6],
      [1,16,13],
      [16,6,9],
      [16,21,17],
      [21,16,9],
      [4,12,15],
      [15,7,4],
      [14,17,18],
      [21,18,17],
      [19,20,21],
      [18,21,20],
      [11,13,10],
      [15,12,10],
      [16,10,13],
      [16,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.735,-5.813],[5.417,-2.734]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.59,0.65],[7.6,9.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.39,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-22-amsterdam",
  name: "Stettineiland 22",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/04/24/TMX7316010203-000277/pano_0001_001306/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
