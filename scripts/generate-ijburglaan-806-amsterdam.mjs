// IJburglaan 806 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012103749",
  origin: [128221.19,485359.16],
  groundHeight: 44.395,
  groundSamplePoints: [[-4.6,-5.244],[-3.586,-6.135],[-5.615,-4.353],[-5.293,-6.033]],
  groundNapM: 1.405,
  parts: [
  {
    vertices: [
      [-1.68,-6.015,-0.55],
      [-5.738,-2.451,-0.55],
      [1.689,6.008,-0.55],
      [5.747,2.446,-0.55],
      [-5.738,-2.451,10.388],
      [-1.68,-6.015,10.41],
      [5.747,2.446,10.441],
      [1.689,6.008,10.419],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.738,-2.448],[-1.681,-6.011]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.24,0.72],[4.43,6.57,0.65],[7.58,9.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.35,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-806-amsterdam",
  name: "IJburglaan 806",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000489/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
