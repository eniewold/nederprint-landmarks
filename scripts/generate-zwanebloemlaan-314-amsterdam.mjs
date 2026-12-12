// Zwanebloemlaan 314 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098382",
  origin: [128542.67,484947.19],
  groundHeight: 44.541,
  groundSamplePoints: [[4.521,5.153],[5.5,4.294],[3.543,6.011],[5.214,5.942]],
  groundNapM: 1.551,
  parts: [
  {
    vertices: [
      [1.675,5.851,-0.55],
      [5.589,2.418,-0.55],
      [-1.67,-5.856,-0.55],
      [-5.587,-2.423,-0.55],
      [5.589,2.418,8.818],
      [1.675,5.851,8.82],
      [-1.67,-5.856,8.675],
      [-5.587,-2.423,8.677],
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
    line: [[5.588,2.421],[1.674,5.855]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.51,0.65],[6.52,8.14,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.78,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-314-amsterdam",
  name: "Zwanebloemlaan 314",
  description: "De gevel aan de waterzijde is circa 5,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00990/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
