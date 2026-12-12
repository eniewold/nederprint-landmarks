// IJburglaan 814 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135347",
  origin: [128231.48,485350.13],
  groundHeight: 43.991,
  groundSamplePoints: [[-4.602,-5.249],[-5.637,-4.34],[-3.567,-6.158],[-5.295,-6.038]],
  groundNapM: 1.001,
  parts: [
  {
    vertices: [
      [1.647,6.041,-0.55],
      [5.787,2.407,-0.55],
      [-1.64,-6.056,-0.55],
      [-5.782,-2.421,-0.55],
      [1.279,-2.73,-0.55],
      [-2.601,1.202,-0.55],
      [5.787,2.407,16.617],
      [1.647,6.041,16.65],
      [-2.601,1.202,10.731],
      [-2.601,1.202,16.614],
      [-5.782,-2.421,10.848],
      [-1.64,-6.056,10.712],
      [1.279,-2.73,10.604],
      [1.279,-2.73,16.579],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [11,3,2],
      [3,11,10],
      [4,12,2],
      [11,2,12],
      [13,8,12],
      [8,13,9],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [10,11,12],
      [12,8,10],
      [7,9,6],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.782,-2.417],[-1.641,-6.052]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.35,0.72],[4.54,6.79,0.65],[7.8,10.05,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.69,
    sill: false,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-814-amsterdam",
  name: "IJburglaan 814",
  description: "De gevel aan de waterzijde is circa 5,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000488/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
