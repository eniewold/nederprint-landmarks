// Nieuwe Achtergracht 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180465",
  origin: [122367.09,486213.83],
  groundHeight: 43.884,
  groundSamplePoints: [[2.005,-8.035],[3.401,-7.612],[0.608,-8.459],[2.31,-9.04]],
  groundNapM: 0.894,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 11 m².",
  parts: [
  {
    vertices: [
      [-3.968,2.919,-0.55],
      [1.135,5.333,-0.55],
      [1.235,4.983,-0.55],
      [4.402,-5.893,-0.55],
      [-1.183,-7.588,-0.55],
      [0.919,-6.95,-0.55],
      [-1.591,-6.053,-0.55],
      [0.919,-6.95,15.204],
      [0.919,-6.95,13.035],
      [4.402,-5.893,15.21],
      [1.171,-6.681,15.217],
      [1.171,-6.681,13.283],
      [-1.591,-6.053,15.308],
      [-1.591,-6.053,15.256],
      [-1.183,-7.588,13.071],
      [1.235,4.983,15.97],
      [1.135,5.333,15.994],
      [-3.968,2.919,15.931],
    ],
    faces: [
      [0,1,2],
      [6,3,5],
      [5,4,6],
      [6,0,2],
      [3,6,2],
      [8,5,3],
      [8,9,7],
      [9,8,3],
      [7,11,8],
      [11,7,10],
      [10,13,11],
      [13,10,12],
      [8,4,5],
      [4,8,14],
      [2,15,9],
      [9,3,2],
      [1,16,15],
      [15,2,1],
      [14,6,4],
      [6,14,13],
      [13,0,6],
      [13,12,17],
      [0,13,17],
      [0,17,1],
      [16,1,17],
      [11,14,8],
      [14,11,13],
      [10,7,9],
      [17,12,15],
      [15,16,17],
      [10,9,15],
      [10,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.18,-7.591],[4.405,-5.896]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.76,0.72],[4.84,7.0,0.58],[7.9,10.05,0.58],[10.95,13.11,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.75,
    sill: true,
    ledge: 4.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-65-amsterdam",
  name: "Nieuwe Achtergracht 65",
  description: "De gevel aan de waterzijde is circa 5,84 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02350/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
