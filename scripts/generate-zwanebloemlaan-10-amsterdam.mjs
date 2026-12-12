// Zwanebloemlaan 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012134567",
  origin: [127945.2,485471.82],
  groundHeight: 44.011,
  groundSamplePoints: [[4.522,5.144],[5.48,4.303],[3.564,5.985],[5.215,5.933]],
  groundNapM: 1.021,
  parts: [
  {
    vertices: [
      [1.715,5.807,-0.55],
      [5.549,2.444,-0.55],
      [-1.714,-5.819,-0.55],
      [-5.548,-2.454,-0.55],
      [5.549,2.444,8.54],
      [1.715,5.807,8.561],
      [-1.714,-5.819,8.453],
      [-5.548,-2.454,8.474],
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
    line: [[5.548,2.447],[1.715,5.811]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.72],[3.81,5.33,0.65],[6.34,7.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.5,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-10-amsterdam",
  name: "Zwanebloemlaan 10",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00831/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
