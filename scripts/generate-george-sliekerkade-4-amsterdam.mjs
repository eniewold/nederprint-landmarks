// George Sliekerkade 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012139133",
  origin: [128722.32,485026.89],
  groundHeight: 44.608,
  groundSamplePoints: [[-4.854,4.264],[-4.013,5.221],[-5.696,3.306],[-5.643,4.957]],
  groundNapM: 1.618,
  parts: [
  {
    vertices: [
      [-5.524,1.454,-0.55],
      [-2.157,5.285,-0.55],
      [5.527,-1.467,-0.55],
      [2.162,-5.3,-0.55],
      [-2.157,5.285,6.315],
      [-5.524,1.454,6.319],
      [5.527,-1.467,6.16],
      [2.162,-5.3,6.164],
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
    line: [[-2.157,5.288],[-5.523,1.457]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.27,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "george-sliekerkade-4-amsterdam",
  name: "George Sliekerkade 4",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00033/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
