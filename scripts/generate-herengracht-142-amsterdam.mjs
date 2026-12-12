// Herengracht 142 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177020",
  origin: [120990.43,487597.58],
  groundHeight: 44.428,
  groundSamplePoints: [[9.736,-5.548],[9.218,-6.486],[10.253,-4.611],[10.655,-6.056]],
  groundNapM: 1.438,
  parts: [
  {
    vertices: [
      [-9.62,3.04,-0.55],
      [-7.493,6.758,-0.55],
      [9.589,-3.013,-0.55],
      [7.52,-6.763,-0.55],
      [-2.74,-0.895,-0.55],
      [-2.345,3.812,-0.55],
      [-6.079,1.014,-0.55],
      [-3.334,4.378,-0.55],
      [-7.493,6.758,8.285],
      [-9.62,3.04,8.267],
      [-6.079,1.014,8.199],
      [-2.74,-0.895,16.113],
      [-2.74,-0.895,10.797],
      [7.52,-6.763,16.168],
      [9.589,-3.013,16.204],
      [-2.345,3.812,16.14],
      [-2.345,3.812,10.919],
      [-1.911,0.334,10.842],
      [-1.911,0.334,16.126],
      [-3.334,4.378,10.915],
      [-3.334,4.378,8.206],
      [-6.079,1.014,10.784],
    ],
    faces: [
      [4,2,3],
      [5,4,6],
      [6,0,1],
      [6,7,5],
      [2,4,5],
      [7,6,1],
      [9,1,0],
      [1,9,8],
      [10,0,6],
      [0,10,9],
      [12,4,3],
      [12,13,11],
      [13,12,3],
      [2,14,13],
      [13,3,2],
      [18,16,17],
      [16,18,15],
      [21,20,10],
      [20,21,19],
      [1,8,20],
      [20,7,1],
      [10,6,4],
      [10,12,21],
      [12,10,4],
      [11,17,12],
      [17,11,18],
      [20,19,16],
      [5,7,20],
      [20,16,5],
      [16,15,14],
      [2,5,16],
      [16,14,2],
      [9,10,8],
      [20,8,10],
      [12,17,21],
      [19,21,16],
      [17,16,21],
      [11,13,18],
      [14,15,18],
      [14,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.519,-6.771],[9.589,-3.021]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.52,0.72],[4.6,6.65,0.58],[7.55,9.6,0.58],[10.5,12.55,0.58],[13.45,15.49,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.13,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-142-amsterdam",
  name: "Herengracht 142",
  description: "De gevel aan de waterzijde is circa 4,28 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track01_Sphere_00665/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
