// De Boelelaan 850 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183294",
  origin: [119716.98,483154.69],
  groundHeight: 42.428,
  groundSamplePoints: [[-0.021,2.895],[-0.921,2.888],[0.879,2.903],[-0.03,3.945]],
  groundNapM: -0.562,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.812,1.515,-0.55],
      [1.787,1.545,-0.55],
      [1.813,-1.543,-0.55],
      [-1.786,-1.575,-0.55],
      [1.787,1.545,3.774],
      [-1.812,1.515,3.775],
      [1.813,-1.543,3.74],
      [-1.786,-1.575,3.741],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.79,1.56],[-1.81,1.53]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.09,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.73,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-boelelaan-850-amsterdam",
  name: "De Boelelaan 850",
  description: "De gevel aan de waterzijde is circa 3,6 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-29_09-16-01_00906/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
