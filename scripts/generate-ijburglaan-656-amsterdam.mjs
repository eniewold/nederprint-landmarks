// IJburglaan 656 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012074366",
  origin: [128013.47,485542.46],
  groundHeight: 46.312,
  groundSamplePoints: [[-4.172,-4.792],[-3.121,-5.716],[-5.223,-3.869],[-4.865,-5.581]],
  groundNapM: 3.322,
  courts: 0,
  parts: [
  {
    vertices: [
      [-5.382,-1.934,-0.55],
      [1.227,5.672,-0.55],
      [1.433,5.494,-0.55],
      [1.384,5.438,-0.55],
      [5.383,1.925,-0.55],
      [-1.178,-5.628,-0.55],
      [1.511,5.326,-0.55],
      [-5.04,-2.235,-0.55],
      [5.383,1.925,12.503],
      [1.511,5.326,12.517],
      [1.227,5.672,13.077],
      [-5.382,-1.934,11.653],
      [1.384,5.438,13.077],
      [1.433,5.494,13.077],
      [-5.04,-2.235,12.325],
      [-5.04,-2.235,12.475],
      [1.511,5.326,13.077],
      [-1.178,-5.628,12.311],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [3,7,0],
      [1,3,0],
      [4,7,6],
      [6,7,3],
      [6,9,8],
      [8,4,6],
      [10,1,0],
      [0,11,10],
      [13,12,2],
      [3,2,12],
      [1,10,2],
      [13,2,10],
      [14,0,7],
      [14,15,11],
      [0,14,11],
      [9,16,15],
      [15,14,9],
      [4,8,17],
      [17,5,4],
      [17,7,5],
      [7,17,14],
      [3,12,9],
      [9,6,3],
      [16,9,12],
      [8,9,14],
      [14,17,8],
      [11,15,12],
      [13,10,12],
      [16,12,15],
      [11,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.382,-1.931],[-1.179,-5.625]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.88,0.72],[5.07,7.85,0.65],[8.86,11.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.28,
    sill: false,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-656-amsterdam",
  name: "IJburglaan 656",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000043/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
