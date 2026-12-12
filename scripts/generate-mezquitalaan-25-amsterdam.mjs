// Mezquitalaan 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121986",
  origin: [117194.79,487007.04],
  groundHeight: 42.335,
  groundSamplePoints: [[-6.584,1.746],[-6.909,0.518],[-6.26,2.975],[-7.599,2.015]],
  groundNapM: -0.655,
  parts: [
  {
    vertices: [
      [-5.779,-0.478,-0.55],
      [-5.875,-0.452,-0.55],
      [-5.444,1.184,-0.55],
      [-5.346,1.158,-0.55],
      [-4.629,3.87,-0.55],
      [5.956,1.06,-0.55],
      [4.659,-3.853,-0.55],
      [-5.927,-1.043,-0.55],
      [-5.875,-0.452,8.295],
      [-5.779,-0.478,8.296],
      [-4.629,3.87,8.301],
      [-5.346,1.158,8.298],
      [5.956,1.06,8.374],
      [4.659,-3.853,8.368],
      [-5.444,1.184,8.297],
      [-5.927,-1.043,8.295],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [6,3,5],
      [6,0,3],
      [8,1,0],
      [0,9,8],
      [11,4,3],
      [4,11,10],
      [4,10,5],
      [12,5,10],
      [5,12,13],
      [13,6,5],
      [2,14,3],
      [11,3,14],
      [8,2,1],
      [2,8,14],
      [15,7,6],
      [6,13,15],
      [15,0,7],
      [0,15,9],
      [14,8,11],
      [12,10,11],
      [15,13,9],
      [9,11,8],
      [12,11,13],
      [11,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.63,3.858],[-5.928,-1.055]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.14,0.72],[5.33,7.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.26,
    sill: false,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-25-amsterdam",
  name: "Mezquitalaan 25",
  description: "De gevel aan de waterzijde is circa 5,08 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00909/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
