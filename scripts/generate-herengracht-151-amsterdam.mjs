// Herengracht 151 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176017",
  origin: [121059.09,487592.72],
  groundHeight: 43.495,
  groundSamplePoints: [[-7.776,3.991],[-8.305,3.086],[-7.246,4.897],[-8.682,4.522]],
  groundNapM: 0.505,
  parts: [
  {
    vertices: [
      [-0.601,-1.769,-0.55],
      [-7.67,1.507,-0.55],
      [-5.55,5.128,-0.55],
      [2.795,0.274,-0.55],
      [3.929,0.38,-0.55],
      [7.929,-1.95,-0.55],
      [6.221,-4.799,-0.55],
      [0.833,1.416,-0.55],
      [-0.34,-1.884,-0.55],
      [7.929,-1.95,10.481],
      [3.929,0.38,10.626],
      [6.221,-4.799,10.399],
      [-7.67,1.507,12.453],
      [-0.601,-1.769,12.328],
      [2.795,0.274,10.639],
      [-5.55,5.128,12.465],
      [-0.34,-1.884,10.604],
      [-0.34,-1.884,12.323],
      [0.833,1.416,10.71],
      [0.833,1.416,12.344],
    ],
    faces: [
      [7,1,2],
      [8,7,3],
      [6,4,5],
      [3,6,8],
      [1,7,0],
      [4,6,3],
      [0,7,8],
      [4,10,9],
      [9,5,4],
      [5,9,11],
      [11,6,5],
      [13,1,0],
      [1,13,12],
      [3,14,10],
      [10,4,3],
      [12,2,1],
      [2,12,15],
      [16,0,8],
      [16,17,13],
      [0,16,13],
      [18,19,17],
      [17,16,18],
      [7,18,14],
      [14,3,7],
      [2,15,18],
      [18,7,2],
      [19,18,15],
      [11,8,6],
      [8,11,16],
      [13,17,19],
      [15,12,19],
      [13,19,12],
      [14,18,16],
      [9,10,11],
      [16,11,14],
      [14,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.551,5.12],[-7.67,1.499]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.62,0.72],[4.7,6.55,0.58],[7.45,9.3,0.58],[10.2,12.05,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.41,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-151-amsterdam",
  name: "Herengracht 151",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00777/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
