// Ruysdaelkade 201 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161193",
  origin: [120917.59,484980.62],
  groundHeight: 43.79,
  groundSamplePoints: [[-7.997,-1.182],[-8.0,0.177],[-7.995,-2.541],[-9.048,-1.184]],
  groundNapM: 0.8,
  parts: [
  {
    vertices: [
      [-6.654,1.524,-0.55],
      [6.186,3.901,-0.55],
      [7.013,-1.48,-0.55],
      [-6.642,-3.913,-0.55],
      [-5.897,-3.78,-0.55],
      [-5.322,1.771,-0.55],
      [-5.322,1.771,13.587],
      [-6.654,1.524,13.534],
      [6.186,3.901,15.51],
      [-5.322,1.771,15.358],
      [-6.642,-3.913,13.419],
      [-5.897,-3.78,13.449],
      [7.013,-1.48,15.473],
      [-5.897,-3.78,15.302],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [10,0,3],
      [0,10,7],
      [10,3,4],
      [4,11,10],
      [1,8,12],
      [12,2,1],
      [13,6,11],
      [6,13,9],
      [11,4,2],
      [11,12,13],
      [12,11,2],
      [7,10,11],
      [11,6,7],
      [8,9,12],
      [13,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.653,1.539],[-6.642,-3.898]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.89,0.72],[4.49,6.63,0.65],[7.23,9.36,0.65],[10.82,12.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.42,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-201-amsterdam",
  name: "Ruysdaelkade 201",
  description: "De gevel aan de waterzijde is circa 5,44 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_12-19-22_01476/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
