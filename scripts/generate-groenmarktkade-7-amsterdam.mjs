// Groenmarktkade 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169818",
  origin: [120133.09,487177.73],
  groundHeight: 43.59,
  groundSamplePoints: [[-6.581,-2.562],[-7.027,-0.858],[-6.134,-4.267],[-7.597,-2.829]],
  groundNapM: 0.6,
  parts: [
  {
    vertices: [
      [-6.167,1.176,-0.55],
      [4.382,5.609,-0.55],
      [6.168,-1.21,-0.55],
      [-4.38,-5.644,-0.55],
      [-2.291,-4.765,-0.55],
      [-4.087,2.05,-0.55],
      [-2.515,2.71,-0.55],
      [0.869,4.132,-0.55],
      [2.787,-2.632,-0.55],
      [-0.795,-4.137,-0.55],
      [0.869,4.132,15.297],
      [0.869,4.132,13.119],
      [-2.515,2.71,15.359],
      [4.382,5.609,13.222],
      [-2.291,-4.765,17.529],
      [-0.795,-4.137,15.497],
      [6.168,-1.21,13.121],
      [-6.167,1.176,13.695],
      [-4.38,-5.644,13.711],
      [2.787,-2.632,13.021],
      [2.787,-2.632,15.432],
      [-4.087,2.05,17.494],
    ],
    faces: [
      [4,3,0],
      [8,6,7],
      [7,1,2],
      [6,8,9],
      [5,4,0],
      [6,9,5],
      [8,7,2],
      [4,5,9],
      [6,12,11],
      [11,7,6],
      [10,11,12],
      [7,11,1],
      [13,1,11],
      [15,4,9],
      [4,15,14],
      [1,13,16],
      [16,2,1],
      [17,0,3],
      [3,18,17],
      [19,9,8],
      [19,20,15],
      [9,19,15],
      [0,17,5],
      [21,5,17],
      [5,21,12],
      [12,6,5],
      [11,10,19],
      [20,19,10],
      [19,8,2],
      [2,16,19],
      [18,3,4],
      [4,14,18],
      [14,15,21],
      [12,21,15],
      [12,15,20],
      [20,10,12],
      [13,11,16],
      [19,16,11],
      [17,14,21],
      [14,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.168,1.189],[-4.382,-5.63]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.68,0.65],[6.69,8.43,0.65],[9.44,11.17,0.65],[12.18,13.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.56,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenmarktkade-7-amsterdam",
  name: "Groenmarktkade 7",
  description: "De gevel aan de waterzijde is circa 7,05 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track10_Sphere_00020/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
