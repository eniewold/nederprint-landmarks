// Zwanebloemlaan 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065052",
  origin: [128025.37,485401.43],
  groundHeight: 43.916,
  groundSamplePoints: [[4.512,5.137],[5.513,4.257],[3.511,6.016],[5.205,5.925]],
  groundNapM: 0.926,
  parts: [
  {
    vertices: [
      [1.619,5.878,-0.55],
      [5.623,2.36,-0.55],
      [-1.625,-5.886,-0.55],
      [-5.631,-2.369,-0.55],
      [5.623,2.36,11.645],
      [1.619,5.878,11.569],
      [-1.625,-5.886,11.533],
      [-5.631,-2.369,11.457],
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
    line: [[5.623,2.363],[1.619,5.882]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.7,0.72],[3.89,5.56,0.65],[6.57,8.23,0.65],[9.24,10.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.54,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-50-amsterdam",
  name: "Zwanebloemlaan 50",
  description: "De gevel aan de waterzijde is circa 5,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00852/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
