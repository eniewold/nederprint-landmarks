// Passeerdersgracht 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173807",
  origin: [120574.29,486701.75],
  groundHeight: 43.411,
  groundSamplePoints: [[-2.295,4.427],[-3.032,4.068],[-1.558,4.786],[-2.755,5.371]],
  groundNapM: 0.421,
  parts: [
  {
    vertices: [
      [3.155,-2.451,-0.55],
      [0.307,-3.983,-0.55],
      [-3.177,2.492,-0.55],
      [-0.23,3.927,-0.55],
      [0.307,-3.983,13.984],
      [3.155,-2.451,13.737],
      [-0.23,3.927,13.998],
      [-3.177,2.492,14.253],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.23,3.931],[-3.178,2.495]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.85,0.72],[4.93,7.14,0.58],[8.04,10.26,0.58],[11.16,13.37,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.01,
    sill: true,
    ledge: 4.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersgracht-7-amsterdam",
  name: "Passeerdersgracht 7",
  description: "De gevel aan de waterzijde is circa 3,28 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00382/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
