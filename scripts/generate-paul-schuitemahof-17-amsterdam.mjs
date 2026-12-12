// Paul Schuitemahof 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012137726",
  origin: [128393.72,485640.42],
  groundHeight: 43.084,
  groundSamplePoints: [[4.477,5.07],[3.35,6.059],[5.604,4.081]],
  groundNapM: 0.094,
  parts: [
  {
    vertices: [
      [1.332,6.03,-0.55],
      [5.841,2.073,-0.55],
      [-1.327,-6.036,-0.55],
      [-5.841,-2.077,-0.55],
      [-2.45,1.756,-0.55],
      [1.111,-3.279,-0.55],
      [1.332,6.03,13.306],
      [-2.45,1.756,10.304],
      [-2.45,1.756,13.267],
      [-1.746,1.434,10.303],
      [-1.746,1.434,13.265],
      [5.841,2.073,13.272],
      [-5.841,-2.077,10.392],
      [-1.327,-6.036,10.412],
      [1.111,-3.279,10.349],
      [1.111,-3.279,13.224],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [0,6,11],
      [11,1,0],
      [7,4,3],
      [3,12,7],
      [12,3,2],
      [2,13,12],
      [5,14,2],
      [13,2,14],
      [10,9,14],
      [14,15,10],
      [1,11,14],
      [14,5,1],
      [15,14,11],
      [12,13,14],
      [9,7,12],
      [12,14,9],
      [6,8,10],
      [15,11,10],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.841,2.077],[1.332,6.033]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.13,0.72],[4.32,6.4,0.65],[7.41,9.5,0.65],[10.51,12.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.24,
    sill: false,
    ledge: 3.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-17-amsterdam",
  name: "Paul Schuitemahof 17",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000564/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
