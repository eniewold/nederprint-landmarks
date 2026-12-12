// Da Costakade 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161162",
  origin: [119874.78,487121.19],
  groundHeight: 44.274,
  groundSamplePoints: [[8.546,-0.362],[8.798,1.121],[8.293,-1.844],[9.581,-0.538]],
  groundNapM: 1.284,
  parts: [
  {
    vertices: [
      [6.71,-3.102,-0.55],
      [-8.642,-2.63,-0.55],
      [-8.57,-0.331,-0.55],
      [-6.259,-0.401,-0.55],
      [-6.147,3.253,-0.55],
      [7.72,2.828,-0.55],
      [-6.053,-2.71,-0.55],
      [-5.338,3.229,-0.55],
      [-8.642,-2.63,9.466],
      [-6.053,-2.71,10.862],
      [6.71,-3.102,13.453],
      [7.72,2.828,13.437],
      [-5.338,3.229,10.968],
      [-5.338,3.229,13.634],
      [-6.259,-0.401,10.643],
      [-8.57,-0.331,9.397],
      [-6.147,3.253,10.532],
      [-6.053,-2.71,13.646],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [3,7,0],
      [6,3,0],
      [8,1,6],
      [6,9,8],
      [5,11,0],
      [10,0,11],
      [12,13,11],
      [5,7,12],
      [12,11,5],
      [2,15,3],
      [14,3,15],
      [16,4,3],
      [3,14,16],
      [15,2,1],
      [1,8,15],
      [9,6,0],
      [9,10,17],
      [10,9,0],
      [4,16,7],
      [12,7,16],
      [17,12,9],
      [12,17,13],
      [10,11,13],
      [13,17,10],
      [15,8,14],
      [12,16,14],
      [9,14,8],
      [9,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.71,-3.1],[7.72,2.83]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.17,0.72],[4.36,6.49,0.65],[7.5,9.63,0.65],[10.64,12.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.41,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-38-amsterdam",
  name: "Da Costakade 38",
  description: "De gevel aan de waterzijde is circa 6,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00595/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
