// IJburglaan 710 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122303",
  origin: [128091.65,485474.1],
  groundHeight: 46.345,
  groundSamplePoints: [[-4.03,-4.585],[-2.978,-5.51],[-5.083,-3.66],[-4.723,-5.374]],
  groundNapM: 3.355,
  parts: [
  {
    vertices: [
      [-1.033,-5.425,-0.55],
      [-5.243,-1.724,-0.55],
      [1.038,5.424,-0.55],
      [5.249,1.725,-0.55],
      [1.072,-3.028,-0.55],
      [-3.127,0.685,-0.55],
      [-3.127,0.685,12.328],
      [-3.127,0.685,9.489],
      [1.072,-3.028,9.492],
      [1.072,-3.028,12.323],
      [-5.243,-1.724,9.537],
      [1.038,5.424,12.452],
      [5.249,1.725,12.447],
      [-1.033,-5.425,9.54],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [7,5,1],
      [1,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,12],
      [12,3,2],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [10,1,0],
      [0,13,10],
      [4,8,0],
      [13,0,8],
      [11,6,12],
      [9,12,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.244,-1.721],[-1.034,-5.421]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,5.99,0.65],[7.0,8.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.49,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-710-amsterdam",
  name: "IJburglaan 710",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000506/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
