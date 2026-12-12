// Marnixstraat 220 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170799",
  origin: [120188.94,487163.24],
  groundHeight: 44.318,
  groundSamplePoints: [[6.305,2.702],[6.864,1.39],[5.747,4.014],[7.271,3.113]],
  groundNapM: 1.328,
  parts: [
  {
    vertices: [
      [-6.183,0.432,-0.55],
      [3.948,4.785,-0.55],
      [6.181,-0.465,-0.55],
      [-3.959,-4.794,-0.55],
      [-4.644,-3.187,-0.55],
      [-5.09,0.902,-0.55],
      [5.75,0.551,-0.55],
      [-5.09,0.902,15.707],
      [-6.183,0.432,15.617],
      [3.948,4.785,16.284],
      [-5.09,0.902,16.32],
      [-3.959,-4.794,13.333],
      [6.181,-0.465,13.422],
      [-3.433,-2.752,15.707],
      [-3.433,-2.752,16.323],
      [-4.644,-3.187,13.363],
      [-3.433,-2.752,13.372],
      [5.75,0.551,13.441],
      [5.75,0.551,16.288],
      [-4.644,-3.187,15.61],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [6,2,3],
      [6,4,5],
      [4,6,3],
      [0,8,5],
      [7,5,8],
      [7,10,9],
      [1,5,7],
      [7,9,1],
      [11,3,2],
      [2,12,11],
      [10,7,13],
      [13,14,10],
      [11,4,3],
      [4,11,15],
      [13,16,17],
      [13,18,14],
      [18,13,17],
      [6,17,12],
      [12,2,6],
      [15,0,4],
      [15,19,8],
      [0,15,8],
      [1,9,17],
      [17,6,1],
      [18,17,9],
      [19,15,16],
      [16,13,19],
      [7,8,19],
      [19,13,7],
      [10,14,9],
      [18,9,14],
      [12,17,16],
      [15,11,16],
      [12,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.18,-0.451],[3.946,4.797]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.17,0.72],[4.36,6.48,0.65],[7.49,9.62,0.65],[10.63,12.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.4,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-220-amsterdam",
  name: "Marnixstraat 220",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00128/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
