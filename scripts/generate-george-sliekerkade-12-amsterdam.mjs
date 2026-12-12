// George Sliekerkade 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012133744",
  origin: [128740.11,485047.15],
  groundHeight: 44.637,
  groundSamplePoints: [[-4.851,4.266],[-4.01,5.224],[-5.692,3.308],[-5.64,4.959]],
  groundNapM: 1.647,
  parts: [
  {
    vertices: [
      [-5.52,1.456,-0.55],
      [-2.155,5.288,-0.55],
      [5.524,-1.454,-0.55],
      [2.162,-5.289,-0.55],
      [-2.155,5.288,6.28],
      [-5.52,1.456,6.289],
      [5.524,-1.454,6.16],
      [2.162,-5.289,6.169],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.154,5.291],[-5.519,1.459]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.24,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "george-sliekerkade-12-amsterdam",
  name: "George Sliekerkade 12",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00027/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
