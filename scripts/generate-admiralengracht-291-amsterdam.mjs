// Admiralengracht 291 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012116814",
  origin: [118793.21,487342.57],
  groundHeight: 43.466,
  groundSamplePoints: [[5.905,0.918],[6.209,-0.805],[5.601,2.641],[6.939,1.1]],
  groundNapM: 0.476,
  parts: [
  {
    vertices: [
      [-5.662,2.427,-0.55],
      [3.969,4.122,-0.55],
      [5.184,-2.771,-0.55],
      [-3.223,-4.253,-0.55],
      [-3.783,-1.081,-0.55],
      [-5.005,-1.296,-0.55],
      [0.465,-3.602,-0.55],
      [-2.184,3.038,-0.55],
      [-2.184,3.038,14.629],
      [-2.184,3.038,12.151],
      [-1.345,-0.178,12.203],
      [-1.345,-0.178,14.612],
      [-5.662,2.427,12.098],
      [-5.005,-1.296,12.152],
      [-3.783,-1.081,12.171],
      [-0.318,0.883,14.625],
      [-0.318,0.883,12.209],
      [0.465,-3.602,12.274],
      [0.465,-3.602,14.599],
      [3.969,4.122,14.673],
      [-3.223,-4.253,12.217],
      [5.184,-2.771,14.632],
    ],
    faces: [
      [1,2,6],
      [6,3,4],
      [4,5,0],
      [7,1,6],
      [7,4,0],
      [4,7,6],
      [8,9,10],
      [10,11,8],
      [12,0,5],
      [5,13,12],
      [13,5,4],
      [4,14,13],
      [15,16,17],
      [17,18,15],
      [16,15,11],
      [11,10,16],
      [9,8,19],
      [1,7,9],
      [9,19,1],
      [14,4,3],
      [3,20,14],
      [17,6,2],
      [17,21,18],
      [21,17,2],
      [1,19,21],
      [21,2,1],
      [20,3,6],
      [6,17,20],
      [0,12,7],
      [9,7,12],
      [15,18,21],
      [8,11,15],
      [21,19,15],
      [8,15,19],
      [17,16,10],
      [14,20,10],
      [12,13,14],
      [10,9,14],
      [17,10,20],
      [12,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.184,-2.763],[3.968,4.13]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.69,0.65],[6.7,8.45,0.65],[9.46,11.2,0.65],[12.21,13.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.6,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-291-amsterdam",
  name: "Admiralengracht 291",
  description: "De gevel aan de waterzijde is circa 7,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00384/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
