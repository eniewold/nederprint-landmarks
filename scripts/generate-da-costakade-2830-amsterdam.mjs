// Da Costakade 28–30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012081167",
  origin: [119899.12,487189.44],
  groundHeight: 45.093,
  groundSamplePoints: [[5.181,-0.526],[6.695,3.276],[3.668,-4.328],[6.157,-0.914]],
  groundNapM: 2.103,
  parts: [
  {
    vertices: [
      [-6.228,2.997,-0.55],
      [6.955,7.575,-0.55],
      [0.901,-7.633,-0.55],
      [-1.974,-8.688,-0.55],
      [6.955,7.575,16.872],
      [-6.228,2.997,15.963],
      [0.901,-7.633,16.937],
      [-1.974,-8.688,16.74],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.9,-7.63],[6.954,7.577]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.2,0.72],[4.39,6.58,0.65],[7.59,9.78,0.65],[10.79,12.98,0.65],[13.99,16.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.82,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-2830-amsterdam",
  name: "Da Costakade 28–30",
  description: "De gevel aan de waterzijde is circa 16,37 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00427/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
