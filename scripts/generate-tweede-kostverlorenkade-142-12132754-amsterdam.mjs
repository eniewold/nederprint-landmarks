// Tweede Kostverlorenkade 142 · pand 132754 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132754",
  origin: [119050.31,486285.34],
  groundHeight: 43.506,
  groundSamplePoints: [[-4.983,2.681],[-5.901,0.981],[-4.065,4.381],[-5.907,3.18]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [2.567,0.295,-0.55],
      [5.187,-2.679,-0.55],
      [3.296,-6.184,-0.55],
      [-5.63,-1.369,-0.55],
      [-1.959,5.431,-0.55],
      [0.817,6.515,-0.55],
      [3.026,2.711,-0.55],
      [-5.63,-1.369,14.37],
      [3.296,-6.184,15.33],
      [5.187,-2.679,15.291],
      [2.567,0.295,14.925],
      [3.026,2.711,14.831],
      [-1.959,5.431,14.293],
      [0.817,6.515,14.453],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,6],
      [3,0,2],
      [4,6,0],
      [7,3,2],
      [2,8,7],
      [0,10,1],
      [9,1,10],
      [1,9,2],
      [8,2,9],
      [6,11,0],
      [10,0,11],
      [12,4,3],
      [3,7,12],
      [4,12,5],
      [13,5,12],
      [5,13,6],
      [11,6,13],
      [8,9,10],
      [12,7,10],
      [11,13,12],
      [8,10,7],
      [10,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.96,5.44],[-5.63,-1.36]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.64,2.8,0.72],[3.94,5.62,0.65],[6.87,8.56,0.65],[9.57,11.26,0.65],[12.27,13.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.32,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-kostverlorenkade-142-12132754-amsterdam",
  name: "Tweede Kostverlorenkade 142 · pand 132754",
  description: "De gevel aan de waterzijde is circa 7,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00029/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
