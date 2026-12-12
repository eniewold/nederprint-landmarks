// Teldershof 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238980",
  origin: [115006.9,488180.94],
  groundHeight: 43.016,
  groundSamplePoints: [[4.402,2.9],[-4.507,2.732]],
  groundNapM: 0.026,
  parts: [
  {
    vertices: [
      [-3.206,5.573,-0.55],
      [3.004,5.691,-0.55],
      [3.216,-5.557,-0.55],
      [-2.995,-5.676,-0.55],
      [3.111,0.003,-0.55],
      [-3.1,-0.098,-0.55],
      [3.004,5.691,6.032],
      [-3.206,5.573,6.008],
      [-3.1,-0.098,7.575],
      [3.111,0.003,7.603],
      [-2.995,-5.676,5.922],
      [3.216,-5.557,5.955],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [1,6,4],
      [9,4,6],
      [10,5,3],
      [5,10,8],
      [10,3,2],
      [2,11,10],
      [4,9,11],
      [11,2,4],
      [7,8,6],
      [9,6,8],
      [8,10,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.999,5.686],[-3.21,5.569]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.12,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "teldershof-72-amsterdam",
  name: "Teldershof 72",
  description: "De gevel aan de waterzijde is circa 6,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20240919_0948_Track25_Sphere_00107/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
