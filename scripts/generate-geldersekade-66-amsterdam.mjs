// Geldersekade 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182372",
  origin: [121900.15,487537.39],
  groundHeight: 44.6,
  groundSamplePoints: [[3.571,-1.819],[3.971,-0.701],[3.17,-2.938],[4.559,-2.173]],
  groundNapM: 1.61,
  parts: [
  {
    vertices: [
      [1.498,-3.598,-0.55],
      [-3.369,-0.587,-0.55],
      [-1.162,3.529,-0.55],
      [3.099,0.876,-0.55],
      [1.549,-3.557,-0.55],
      [-3.369,-0.587,10.739],
      [1.498,-3.598,10.791],
      [1.549,-3.557,10.792],
      [-1.162,3.529,10.751],
      [3.099,0.876,10.797],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [6,0,4],
      [4,7,6],
      [5,2,1],
      [2,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,7],
      [7,4,3],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.499,-3.601],[3.1,0.872]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.36,3.2,0.72],[4.28,6.55,0.65],[7.56,9.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.75,
    sill: false,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-66-amsterdam",
  name: "Geldersekade 66",
  description: "De gevel aan de waterzijde is circa 4,75 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00486/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
