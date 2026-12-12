// Jan Vrijmanstraat 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129043",
  origin: [128657.56,484871.08],
  groundHeight: 44.984,
  groundSamplePoints: [[4.541,5.153],[5.555,4.26],[3.526,6.046],[5.234,5.941]],
  groundNapM: 1.994,
  parts: [
  {
    vertices: [
      [1.619,5.927,-0.55],
      [5.679,2.355,-0.55],
      [-1.61,-5.922,-0.55],
      [-5.67,-2.354,-0.55],
      [5.679,2.355,8.914],
      [1.619,5.927,8.904],
      [-1.61,-5.922,9.066],
      [-5.67,-2.354,9.056],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[5.678,2.353],[1.619,5.926]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.58,0.65],[6.59,8.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.87,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-23-amsterdam",
  name: "Jan Vrijmanstraat 23",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02066/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
