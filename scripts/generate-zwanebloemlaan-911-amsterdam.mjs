// Zwanebloemlaan 9–11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088921",
  origin: [127986.3,485479.23],
  groundHeight: 43.231,
  groundSamplePoints: [[7.271,0.538],[-0.405,7.273]],
  groundNapM: 0.241,
  parts: [
  {
    vertices: [
      [1.408,-4.082,-0.55],
      [-3.225,-9.384,-0.55],
      [-3.888,-10.122,-0.55],
      [-9.235,-4.846,-0.55],
      [-8.874,-4.427,-0.55],
      [-4.96,0.02,-0.55],
      [4.039,10.293,-0.55],
      [9.689,5.332,-0.55],
      [0.984,-4.566,-0.55],
      [-4.062,1.044,-0.55],
      [-3.225,-9.384,11.047],
      [0.984,-4.566,9.353],
      [0.984,-4.566,10.907],
      [-4.96,0.02,10.913],
      [-8.874,-4.427,11.043],
      [4.039,10.293,9.646],
      [-4.062,1.044,9.373],
      [9.689,5.332,9.646],
      [-3.888,-10.122,11.069],
      [-4.062,1.044,10.884],
      [1.408,-4.082,9.368],
      [-9.235,-4.846,11.055],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [9,6,7],
      [5,1,4],
      [1,5,8],
      [0,9,7],
      [9,8,5],
      [8,9,0],
      [11,12,10],
      [1,8,11],
      [11,10,1],
      [13,5,4],
      [4,14,13],
      [16,6,9],
      [6,16,15],
      [6,15,17],
      [17,7,6],
      [1,10,2],
      [18,2,10],
      [16,9,5],
      [16,13,19],
      [13,16,5],
      [7,17,20],
      [20,0,7],
      [0,20,11],
      [11,8,0],
      [16,19,11],
      [12,11,19],
      [14,4,3],
      [3,21,14],
      [21,3,2],
      [2,18,21],
      [17,15,16],
      [16,11,20],
      [20,17,16],
      [13,14,10],
      [12,19,13],
      [18,10,21],
      [14,21,10],
      [12,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.689,5.335],[4.039,10.296]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,6.06,0.65],[7.07,8.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.6,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-911-amsterdam",
  name: "Zwanebloemlaan 9–11",
  description: "De gevel aan de waterzijde is circa 7,52 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000049/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
