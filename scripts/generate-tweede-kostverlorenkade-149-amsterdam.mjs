// Tweede Kostverlorenkade 149 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012085419",
  origin: [119024.25,486237.71],
  groundHeight: 43.485,
  groundSamplePoints: [[-4.892,2.18],[-6.2,-0.245],[-3.584,4.604],[-5.816,2.678]],
  groundNapM: 0.495,
  parts: [
  {
    vertices: [
      [6.471,-1.748,-0.55],
      [-3.88,-5.539,-0.55],
      [-6.32,-3.318,-0.55],
      [-1.088,6.379,-0.55],
      [4.613,3.305,-0.55],
      [6.471,-1.748,14.658],
      [4.613,3.305,14.663],
      [-1.088,6.379,14.597],
      [-6.32,-3.318,14.455],
      [-3.88,-5.539,14.478],
      [1.136,0.441,15.172],
      [1.136,0.441,14.592],
      [2.011,2.473,14.618],
      [2.011,2.473,15.157],
      [-1.346,1.374,15.017],
      [-1.346,1.374,14.56],
      [1.228,3.193,15.096],
      [1.228,3.193,14.611],
      [-0.051,3.785,14.596],
      [-0.051,3.785,15.013],
    ],
    faces: [
      [1,3,4],
      [4,0,1],
      [3,1,2],
      [4,6,5],
      [5,0,4],
      [8,3,2],
      [3,8,7],
      [8,2,1],
      [1,9,8],
      [9,1,0],
      [0,5,9],
      [12,13,10],
      [10,11,12],
      [14,15,11],
      [11,10,14],
      [3,7,4],
      [6,4,7],
      [18,19,17],
      [16,17,19],
      [14,18,15],
      [18,14,19],
      [17,16,12],
      [13,12,16],
      [9,5,11],
      [11,15,9],
      [8,9,15],
      [6,11,5],
      [8,15,7],
      [12,11,6],
      [18,7,15],
      [12,6,17],
      [7,18,17],
      [7,17,6],
      [14,10,16],
      [16,19,14],
      [13,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.088,6.388],[-6.32,-3.31]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.73,0.72],[3.92,5.63,0.65],[6.64,8.36,0.65],[9.37,11.08,0.65],[12.09,13.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.45,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-kostverlorenkade-149-amsterdam",
  name: "Tweede Kostverlorenkade 149",
  description: "De gevel aan de waterzijde is circa 11,02 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00018/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
