// Tweede Kostverlorenkade 143 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012072302",
  origin: [119047.89,486278.79],
  groundHeight: 43.525,
  groundSamplePoints: [[-5.456,2.943],[-4.733,4.282],[-6.178,1.603],[-6.38,3.441]],
  groundNapM: 0.535,
  parts: [
  {
    vertices: [
      [2.824,-4.993,-0.55],
      [-5.712,-0.386,-0.55],
      [-2.822,4.972,-0.55],
      [5.716,0.366,-0.55],
      [-5.292,0.393,-0.55],
      [-1.84,4.443,-0.55],
      [2.824,-4.993,15.317],
      [5.716,0.366,15.301],
      [-2.822,4.972,12.676],
      [-5.292,0.393,12.734],
      [-5.292,0.393,14.343],
      [-2.975,2.368,14.445],
      [-5.712,-0.386,14.345],
      [-1.84,4.443,14.44],
    ],
    faces: [
      [4,2,5],
      [5,3,0],
      [0,1,4],
      [4,5,0],
      [3,7,0],
      [6,0,7],
      [8,2,4],
      [4,9,8],
      [10,11,9],
      [9,4,1],
      [9,12,10],
      [12,9,1],
      [12,1,0],
      [0,6,12],
      [2,8,5],
      [13,5,8],
      [5,13,3],
      [7,3,13],
      [11,8,9],
      [8,11,13],
      [12,6,10],
      [11,10,6],
      [7,13,11],
      [7,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.822,4.981],[-5.713,-0.378]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.56,3.22,0.72],[4.1,6.25,0.65],[7.26,9.4,0.65],[10.41,12.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.48,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-kostverlorenkade-143-amsterdam",
  name: "Tweede Kostverlorenkade 143",
  description: "De gevel aan de waterzijde is circa 6,09 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00028/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
