// Westlandgracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012209980",
  origin: [118114.31,484486.97],
  groundHeight: 43.236,
  groundSamplePoints: [[-0.984,5.73],[-0.913,-5.768]],
  groundNapM: 0.246,
  parts: [
  {
    vertices: [
      [-1.866,4.338,-0.55],
      [1.83,4.453,-0.55],
      [1.855,-4.425,-0.55],
      [-1.842,-4.435,-0.55],
      [1.83,4.453,4.471],
      [-1.866,4.338,4.536],
      [1.855,-4.425,4.479],
      [-1.842,-4.435,4.544],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.866,4.352],[-1.841,-4.421]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.85,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.49,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.831,4.467],[-1.866,4.352]],
    margin: 0.3,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.81,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-1-amsterdam",
  name: "Westlandgracht 1",
  description: "De gevel aan de waterzijde is circa 8,77 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-08-01_07-41-26_00041/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
