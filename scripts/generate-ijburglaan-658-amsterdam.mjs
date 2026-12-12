// IJburglaan 658 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012082623",
  origin: [128017.69,485538.75],
  groundHeight: 46.297,
  groundSamplePoints: [[-4.173,-4.79],[-5.231,-3.859],[-3.114,-5.72],[-4.866,-5.578]],
  groundNapM: 3.307,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.163,-5.64,-0.55],
      [-5.398,-1.918,-0.55],
      [1.163,5.635,-0.55],
      [5.398,1.914,-0.55],
      [1.265,-2.843,-0.55],
      [-3.424,0.355,-0.55],
      [-2.523,0.116,12.421],
      [-2.523,0.116,9.556],
      [1.265,-2.843,9.571],
      [1.265,-2.843,12.463],
      [-1.163,-5.64,9.586],
      [1.163,5.635,12.642],
      [-3.424,0.355,9.555],
      [-3.424,0.355,12.401],
      [5.398,1.914,12.681],
      [-5.398,-1.918,9.567],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,7,8],
      [8,9,6],
      [4,8,0],
      [10,0,8],
      [12,2,5],
      [12,13,11],
      [2,12,11],
      [13,12,7],
      [7,6,13],
      [2,11,3],
      [14,3,11],
      [12,5,1],
      [1,15,12],
      [15,1,0],
      [0,10,15],
      [3,14,8],
      [8,4,3],
      [9,8,14],
      [7,12,15],
      [10,8,7],
      [7,15,10],
      [11,13,6],
      [9,14,6],
      [11,6,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.399,-1.915],[-1.164,-5.636]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,6.02,0.65],[7.03,8.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.53,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-658-amsterdam",
  name: "IJburglaan 658",
  description: "De gevel aan de waterzijde is circa 5,64 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000042/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
