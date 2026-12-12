// Tweede Kostverlorenkade 146 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012103795",
  origin: [119037.49,486259.51],
  groundHeight: 43.524,
  groundSamplePoints: [[-5.457,2.945],[-4.735,4.282],[-6.178,1.609],[-6.381,3.444]],
  groundNapM: 0.534,
  parts: [
  {
    vertices: [
      [-2.825,4.968,-0.55],
      [5.711,0.362,-0.55],
      [2.826,-4.983,-0.55],
      [-5.711,-0.377,-0.55],
      [-3.6,3.533,-0.55],
      [-4.658,-0.945,-0.55],
      [-2.825,4.968,14.344],
      [-3.6,3.533,12.65],
      [-3.6,3.533,14.343],
      [-2.717,2.763,14.456],
      [5.711,0.362,15.302],
      [2.826,-4.983,15.298],
      [-5.711,-0.377,12.565],
      [-4.658,-0.945,14.458],
    ],
    faces: [
      [4,0,1],
      [1,2,5],
      [5,3,4],
      [4,1,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [0,6,1],
      [10,1,6],
      [1,10,11],
      [11,2,1],
      [12,4,3],
      [4,12,7],
      [12,3,5],
      [5,13,12],
      [13,5,2],
      [2,11,13],
      [12,9,7],
      [9,12,13],
      [6,8,9],
      [11,10,9],
      [9,13,11],
      [6,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.826,4.977],[-5.711,-0.369]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.51,3.15,0.72],[4.07,6.19,0.65],[7.2,9.33,0.65],[10.34,12.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.38,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-kostverlorenkade-146-amsterdam",
  name: "Tweede Kostverlorenkade 146",
  description: "De gevel aan de waterzijde is circa 6,07 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00024/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
