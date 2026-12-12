// IJburglaan 770 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138012",
  origin: [128174.31,485400.35],
  groundHeight: 43.884,
  groundSamplePoints: [[-4.596,-5.244],[-3.557,-6.156],[-5.635,-4.333],[-5.288,-6.034]],
  groundNapM: 0.894,
  parts: [
  {
    vertices: [
      [-1.627,-6.056,-0.55],
      [-5.783,-2.409,-0.55],
      [1.633,6.042,-0.55],
      [5.788,2.393,-0.55],
      [0.037,-4.161,-0.55],
      [-5.2,-2.921,-0.55],
      [-2.653,1.158,-0.55],
      [1.633,6.042,13.906],
      [-2.653,1.158,10.933],
      [-2.653,1.158,13.849],
      [-1.487,0.118,11.281],
      [-1.487,0.118,13.829],
      [-1.627,-6.056,7.934],
      [0.037,-4.161,7.934],
      [-5.2,-2.921,7.905],
      [5.788,2.393,13.833],
      [-5.783,-2.409,10.92],
      [0.115,-1.311,13.8],
      [0.115,-1.311,7.923],
      [0.037,-4.161,13.757],
      [-5.2,-2.921,11.093],
      [-1.487,0.118,7.909],
    ],
    faces: [
      [6,2,3],
      [5,4,0],
      [6,5,1],
      [4,6,3],
      [5,6,4],
      [8,2,6],
      [8,9,7],
      [2,8,7],
      [9,8,10],
      [10,11,9],
      [4,13,12],
      [12,0,4],
      [14,5,0],
      [0,12,14],
      [2,7,15],
      [15,3,2],
      [16,6,1],
      [6,16,8],
      [19,18,13],
      [18,19,17],
      [14,1,5],
      [14,20,16],
      [1,14,16],
      [10,21,18],
      [10,17,11],
      [17,10,18],
      [20,14,21],
      [21,10,20],
      [3,15,13],
      [13,4,3],
      [19,13,15],
      [8,16,20],
      [20,10,8],
      [13,18,14],
      [14,12,13],
      [21,14,18],
      [7,9,11],
      [19,15,17],
      [7,11,17],
      [7,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.784,-2.406],[-1.627,-6.053]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.67,0.72],[4.86,7.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.88,
    sill: false,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-770-amsterdam",
  name: "IJburglaan 770",
  description: "De gevel aan de waterzijde is circa 5,53 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000495/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
