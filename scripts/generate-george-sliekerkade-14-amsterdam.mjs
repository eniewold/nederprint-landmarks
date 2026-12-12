// George Sliekerkade 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140900",
  origin: [128743.48,485050.99],
  groundHeight: 44.689,
  groundSamplePoints: [[-4.857,4.258],[-4.016,5.216],[-5.698,3.3],[-5.646,4.951]],
  groundNapM: 1.699,
  parts: [
  {
    vertices: [
      [-5.525,1.448,-0.55],
      [-2.161,5.281,-0.55],
      [5.516,-1.46,-0.55],
      [2.154,-5.294,-0.55],
      [-2.161,5.281,6.258],
      [-5.525,1.448,6.248],
      [5.516,-1.46,6.074],
      [2.154,-5.294,6.063],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.16,5.284],[-5.524,1.451]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.21,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "george-sliekerkade-14-amsterdam",
  name: "George Sliekerkade 14",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00026/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
