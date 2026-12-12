// Zwanebloemlaan 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162320",
  origin: [128369.89,485141.14],
  groundHeight: 44.034,
  groundSamplePoints: [[5.694,6.486],[4.507,7.531],[6.882,5.441],[6.388,7.274]],
  groundNapM: 1.044,
  parts: [
  {
    vertices: [
      [-2.425,-7.559,-0.55],
      [-7.187,-3.372,-0.55],
      [2.428,7.559,-0.55],
      [7.178,3.379,-0.55],
      [-4.34,-5.875,-0.55],
      [-5.953,-1.97,-0.55],
      [7.178,3.379,9.078],
      [2.428,7.559,9.076],
      [-5.953,-1.97,6.025],
      [-5.953,-1.97,9.07],
      [-3.669,-5.199,9.071],
      [-3.669,-5.199,5.811],
      [-3.952,-6.035,5.703],
      [-3.952,-6.035,9.071],
      [-4.34,-5.875,5.697],
      [-4.34,-5.875,9.071],
      [-2.425,-7.559,9.072],
      [-7.187,-3.372,5.799],
    ],
    faces: [
      [4,3,0],
      [4,1,5],
      [3,5,2],
      [3,4,5],
      [2,7,3],
      [6,3,7],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [13,11,12],
      [11,13,10],
      [14,15,12],
      [13,12,15],
      [3,6,16],
      [16,0,3],
      [17,5,1],
      [5,17,8],
      [14,1,4],
      [1,14,17],
      [14,4,0],
      [14,16,15],
      [16,14,0],
      [10,8,11],
      [8,10,9],
      [6,7,9],
      [13,15,16],
      [6,9,10],
      [13,16,10],
      [6,10,16],
      [14,12,11],
      [8,17,11],
      [14,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.177,3.382],[2.427,7.563]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.69,0.65],[6.7,8.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.04,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-95-amsterdam",
  name: "Zwanebloemlaan 95",
  description: "De gevel aan de waterzijde is circa 6,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000100/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
