// IJburglaan 746 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012114653",
  origin: [128145.94,485425.25],
  groundHeight: 45.353,
  groundSamplePoints: [[-4.609,-5.241],[-3.595,-6.133],[-5.622,-4.35],[-5.302,-6.03]],
  groundNapM: 2.363,
  parts: [
  {
    vertices: [
      [-1.69,-6.013,-0.55],
      [-5.744,-2.448,-0.55],
      [1.68,6.014,-0.55],
      [5.739,2.454,-0.55],
      [-5.744,-2.448,9.395],
      [-1.69,-6.013,9.461],
      [5.739,2.454,9.468],
      [1.68,6.014,9.401],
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
    line: [[-5.744,-2.445],[-1.69,-6.01]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.91,0.72],[4.1,5.91,0.65],[6.92,8.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.37,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-746-amsterdam",
  name: "IJburglaan 746",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000499/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
