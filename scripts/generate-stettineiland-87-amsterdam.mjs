// Stettineiland 87 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249559",
  origin: [120502.35,489773.24],
  groundHeight: 42.599,
  groundSamplePoints: [[1.437,4.823],[2.242,5.497]],
  groundNapM: -0.391,
  parts: [
  {
    vertices: [
      [-5.751,2.435,-0.55],
      [-1.384,6.092,-0.55],
      [5.754,-2.438,-0.55],
      [1.384,-6.094,-0.55],
      [3.941,-0.272,-0.55],
      [-0.467,-3.882,-0.55],
      [-3.237,-0.57,-0.55],
      [1.129,3.09,-0.55],
      [-5.751,2.435,10.205],
      [-3.237,-0.57,13.759],
      [-0.467,-3.882,9.969],
      [-0.467,-3.882,8.043],
      [3.941,-0.272,8.044],
      [3.941,-0.272,9.909],
      [1.384,-6.094,8.129],
      [-1.384,6.092,10.205],
      [1.129,3.09,13.756],
      [5.754,-2.438,8.129],
    ],
    faces: [
      [7,0,1],
      [5,7,4],
      [4,2,3],
      [7,5,6],
      [0,7,6],
      [5,4,3],
      [8,0,6],
      [6,9,8],
      [13,11,12],
      [11,13,10],
      [11,5,3],
      [3,14,11],
      [8,15,0],
      [1,0,15],
      [1,15,7],
      [16,7,15],
      [2,14,3],
      [14,2,17],
      [4,12,2],
      [17,2,12],
      [11,6,5],
      [11,10,9],
      [6,11,9],
      [7,16,12],
      [12,4,7],
      [13,12,16],
      [8,9,16],
      [16,15,8],
      [11,14,12],
      [17,12,14],
      [9,10,16],
      [13,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.383,6.09],[-5.75,2.433]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.53,6.76,0.65],[7.77,10.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.65,
    sill: false,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-87-amsterdam",
  name: "Stettineiland 87",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/04/24/TMX7316010203-000277/pano_0001_001519/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
