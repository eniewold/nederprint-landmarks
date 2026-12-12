// Eva Besnyöstraat 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135406",
  origin: [128776.52,485053.34],
  groundHeight: 44.746,
  groundSamplePoints: [[4.266,4.858],[5.224,4.017],[3.308,5.7],[4.959,5.647]],
  groundNapM: 1.756,
  parts: [
  {
    vertices: [
      [1.459,5.523,-0.55],
      [5.291,2.158,-0.55],
      [-1.455,-5.522,-0.55],
      [-5.288,-2.157,-0.55],
      [-2.818,0.655,-0.55],
      [0.085,-3.768,-0.55],
      [1.459,5.523,9.095],
      [-2.818,0.655,6.06],
      [-2.818,0.655,8.972],
      [-0.82,-1.039,6.065],
      [-0.82,-1.039,8.973],
      [5.291,2.158,9.095],
      [0.085,-3.768,6.105],
      [0.085,-3.768,8.945],
      [-5.288,-2.157,6.148],
      [-1.455,-5.522,6.16],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [0,6,11],
      [11,1,0],
      [10,9,12],
      [12,13,10],
      [1,11,12],
      [12,5,1],
      [13,12,11],
      [7,4,3],
      [3,14,7],
      [14,3,2],
      [2,15,14],
      [5,12,2],
      [15,2,12],
      [6,8,10],
      [13,11,10],
      [6,10,11],
      [7,14,9],
      [12,9,15],
      [14,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.291,2.161],[1.459,5.527]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.7,0.65],[6.71,8.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.05,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-10-amsterdam",
  name: "Eva Besnyöstraat 10",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00012/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
