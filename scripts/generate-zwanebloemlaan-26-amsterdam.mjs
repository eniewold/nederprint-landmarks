// Zwanebloemlaan 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101286",
  origin: [127976.32,485444.51],
  groundHeight: 43.871,
  groundSamplePoints: [[4.519,5.145],[5.527,4.261],[3.511,6.03],[6.219,5.05]],
  groundNapM: 0.881,
  parts: [
  {
    vertices: [
      [1.613,5.896,-0.55],
      [5.644,2.358,-0.55],
      [-1.611,-5.91,-0.55],
      [-5.65,-2.366,-0.55],
      [5.644,2.358,8.756],
      [1.613,5.896,8.713],
      [-1.611,-5.91,8.533],
      [-5.65,-2.366,8.491],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.644,2.362],[1.613,5.899]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.45,0.65],[6.46,8.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.68,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-26-amsterdam",
  name: "Zwanebloemlaan 26",
  description: "De gevel aan de waterzijde is circa 5,36 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00839/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
