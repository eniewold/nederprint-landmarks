// IJburglaan 706 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061583",
  origin: [128083.26,485481.48],
  groundHeight: 46.285,
  groundSamplePoints: [[-4.032,-4.592],[-2.986,-5.511],[-5.078,-3.672],[-4.725,-5.38]],
  groundNapM: 3.295,
  parts: [
  {
    vertices: [
      [-1.049,-5.419,-0.55],
      [-5.232,-1.742,-0.55],
      [1.049,5.406,-0.55],
      [5.233,1.729,-0.55],
      [0.965,-3.129,-0.55],
      [-3.128,0.652,-0.55],
      [-3.128,0.652,12.375],
      [-3.128,0.652,9.556],
      [0.965,-3.129,9.601],
      [0.965,-3.129,12.362],
      [-5.232,-1.742,9.543],
      [1.049,5.406,12.527],
      [5.233,1.729,12.517],
      [-1.049,-5.419,9.588],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [6,7,8],
      [8,9,6],
      [10,5,1],
      [5,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [2,11,12],
      [12,3,2],
      [10,1,0],
      [0,13,10],
      [4,8,13],
      [13,0,4],
      [6,9,12],
      [12,11,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.233,-1.739],[-1.049,-5.416]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,6.01,0.65],[7.02,8.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.51,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-706-amsterdam",
  name: "IJburglaan 706",
  description: "De gevel aan de waterzijde is circa 5,57 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000508/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
