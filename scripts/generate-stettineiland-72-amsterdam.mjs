// Stettineiland 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247645",
  origin: [120481.22,489727.25],
  groundHeight: 42.777,
  groundSamplePoints: [[4.375,-0.077],[5.181,0.597]],
  groundNapM: -0.213,
  parts: [
  {
    vertices: [
      [-5.187,3.156,-0.55],
      [-2.194,5.674,-0.55],
      [5.183,-3.144,-0.55],
      [2.183,-5.654,-0.55],
      [-0.339,3.457,-0.55],
      [-4.55,2.394,-0.55],
      [2.581,-0.034,-0.55],
      [-0.412,-2.552,-0.55],
      [-0.339,3.457,8.151],
      [-2.194,5.674,8.57],
      [-0.339,3.457,10.724],
      [-2.562,1.747,7.784],
      [-2.562,1.747,10.616],
      [2.581,-0.034,14.714],
      [-5.187,3.156,8.033],
      [-4.55,2.394,7.889],
      [2.183,-5.654,11.029],
      [5.183,-3.144,11.019],
      [-0.412,-2.552,14.714],
      [-4.55,2.394,9.06],
      [-4.063,2.914,7.998],
      [-4.063,2.914,8.986],
    ],
    faces: [
      [5,0,1],
      [2,7,6],
      [7,2,3],
      [4,5,1],
      [6,7,4],
      [5,4,7],
      [1,9,8],
      [8,4,1],
      [11,12,8],
      [10,8,12],
      [8,10,13],
      [6,4,8],
      [8,13,6],
      [15,0,5],
      [0,15,14],
      [17,3,2],
      [3,17,16],
      [16,7,3],
      [7,16,18],
      [6,13,17],
      [17,2,6],
      [0,14,1],
      [9,1,14],
      [15,5,7],
      [15,18,19],
      [18,15,7],
      [20,21,11],
      [12,11,21],
      [19,20,15],
      [20,19,21],
      [21,19,12],
      [13,10,12],
      [18,12,19],
      [18,13,12],
      [9,14,20],
      [11,8,20],
      [15,20,14],
      [9,20,8],
      [16,17,18],
      [13,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.184,-5.657],[5.184,-3.148]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.68,0.72],[3.87,5.52,0.65],[6.53,8.17,0.65],[9.18,10.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.46,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-72-amsterdam",
  name: "Stettineiland 72",
  description: "De gevel aan de waterzijde is circa 3,91 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00970/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
