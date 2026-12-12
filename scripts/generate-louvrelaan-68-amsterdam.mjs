// Louvrelaan 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012079797",
  origin: [117122.57,486858.14],
  groundHeight: 42.34,
  groundSamplePoints: [[-0.044,4.198],[-2.966,4.165],[2.878,4.232],[-0.056,5.248]],
  groundNapM: -0.65,
  parts: [
  {
    vertices: [
      [5.816,2.901,-0.55],
      [5.875,-2.81,-0.55],
      [-5.813,-2.933,-0.55],
      [-5.871,2.766,-0.55],
      [-5.823,-1.958,-0.55],
      [-3.291,2.796,-0.55],
      [-3.009,-2.903,-0.55],
      [-3.009,-2.903,8.484],
      [-3.009,-2.903,6.142],
      [5.875,-2.81,8.542],
      [-5.813,-2.933,6.29],
      [-5.871,2.766,5.625],
      [-5.823,-1.958,5.564],
      [-3.291,2.796,5.619],
      [-3.047,-2.149,6.145],
      [-3.047,-2.149,5.554],
      [-5.823,-1.958,6.291],
      [-3.291,2.796,8.572],
      [-3.047,-2.149,8.495],
      [5.816,2.901,8.632],
    ],
    faces: [
      [4,3,5],
      [6,0,1],
      [6,2,4],
      [0,6,5],
      [5,6,4],
      [8,6,1],
      [8,9,7],
      [9,8,1],
      [8,2,6],
      [2,8,10],
      [12,3,4],
      [3,12,11],
      [3,11,13],
      [13,5,3],
      [12,16,14],
      [14,15,12],
      [14,13,15],
      [14,18,17],
      [13,14,17],
      [0,19,9],
      [9,1,0],
      [13,17,19],
      [0,5,13],
      [13,19,0],
      [12,4,2],
      [12,10,16],
      [10,12,2],
      [7,14,8],
      [14,7,18],
      [11,12,13],
      [15,13,12],
      [19,17,18],
      [7,9,18],
      [19,18,9],
      [16,10,14],
      [8,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.815,2.916],[-5.872,2.781]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.51,0.72],[3.7,4.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.58,
    sill: false,
    ledge: 3.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-68-amsterdam",
  name: "Louvrelaan 68",
  description: "De gevel aan de waterzijde is circa 11,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00806/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
