// Marnixstraat 251 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169032",
  origin: [120294.16,487651.38],
  groundHeight: 43.773,
  groundSamplePoints: [[6.856,-2.709],[6.431,-3.796],[7.281,-1.622],[7.834,-3.091]],
  groundNapM: 0.783,
  parts: [
  {
    vertices: [
      [-6.447,0.07,-0.55],
      [-4.763,4.373,-0.55],
      [6.454,-0.054,-0.55],
      [4.754,-4.403,-0.55],
      [-3.405,-1.144,-0.55],
      [-5.04,3.667,-0.55],
      [6.215,-0.664,-0.55],
      [2.319,-3.43,-0.55],
      [-3.405,-1.144,16.382],
      [-3.405,-1.144,15.648],
      [-3.545,0.055,15.642],
      [-3.545,0.055,15.796],
      [-5.04,3.667,13.052],
      [-6.447,0.07,13.146],
      [-4.763,4.373,12.348],
      [6.454,-0.054,12.268],
      [-3.689,0.112,15.643],
      [6.215,-0.664,12.876],
      [4.754,-4.403,13.178],
      [2.319,-3.43,15.609],
      [2.642,-2.389,15.599],
    ],
    faces: [
      [4,0,5],
      [7,2,6],
      [6,3,7],
      [1,4,5],
      [2,4,1],
      [2,7,4],
      [10,11,9],
      [8,9,11],
      [12,5,0],
      [0,13,12],
      [14,1,5],
      [5,12,14],
      [1,14,15],
      [15,2,1],
      [10,16,11],
      [2,15,6],
      [17,6,15],
      [6,17,3],
      [18,3,17],
      [18,7,3],
      [7,18,19],
      [13,0,4],
      [9,8,13],
      [13,4,9],
      [19,4,7],
      [4,19,9],
      [12,16,10],
      [20,15,10],
      [20,17,15],
      [12,10,14],
      [14,10,15],
      [17,20,18],
      [19,18,20],
      [16,12,13],
      [8,11,16],
      [16,13,8],
      [20,10,9],
      [9,19,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.749,-4.392],[6.449,-0.043]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.37,3.41,0.72],[4.37,6.38,0.58],[7.28,9.29,0.58],[10.19,12.2,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.12,
    sill: true,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-251-amsterdam",
  name: "Marnixstraat 251",
  description: "De gevel aan de waterzijde is circa 4,67 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00022/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
