// Brantasgracht 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135964",
  origin: [123534.31,488038.8],
  groundHeight: 43.877,
  groundSamplePoints: [[6.095,-1.788],[5.753,-2.949],[6.436,-0.627],[7.102,-2.085]],
  groundNapM: 0.887,
  parts: [
  {
    vertices: [
      [-4.109,3.738,-0.55],
      [5.487,0.921,-0.55],
      [4.12,-3.722,-0.55],
      [-5.473,-0.906,-0.55],
      [5.487,0.921,13.906],
      [-4.109,3.738,13.957],
      [4.12,-3.722,13.849],
      [-5.473,-0.906,13.9],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[4.116,-3.729],[5.483,0.915]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.72],[4.46,6.7,0.65],[7.71,9.94,0.65],[10.95,13.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.82,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-2-amsterdam",
  name: "Brantasgracht 2",
  description: "De gevel aan de waterzijde is circa 4,84 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02573/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
