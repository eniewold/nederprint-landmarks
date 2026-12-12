// Majanggracht 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140109",
  origin: [123847.29,487930.15],
  groundHeight: 43.392,
  groundSamplePoints: [[6.7,-1.896],[6.381,-2.984],[7.019,-0.808],[7.708,-2.191]],
  groundNapM: 0.402,
  parts: [
  {
    vertices: [
      [-4.777,3.675,-0.55],
      [6.044,0.646,-0.55],
      [4.768,-3.707,-0.55],
      [-6.047,-0.679,-0.55],
      [6.044,0.646,15.947],
      [-4.777,3.675,15.913],
      [4.768,-3.707,15.974],
      [-6.047,-0.679,15.94],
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
    line: [[4.767,-3.693],[6.042,0.66]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,6.22,0.65],[7.23,9.24,0.65],[10.25,12.25,0.65],[13.26,15.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.91,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-14-amsterdam",
  name: "Majanggracht 14",
  description: "De gevel aan de waterzijde is circa 4,54 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02662/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
