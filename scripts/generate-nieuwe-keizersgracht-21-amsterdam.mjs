// Nieuwe Keizersgracht 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181852",
  origin: [122225.03,486525.46],
  groundHeight: 43.933,
  groundSamplePoints: [[4.411,-14.543],[5.464,-14.21],[3.359,-14.876],[4.728,-15.544]],
  groundNapM: 0.943,
  parts: [
  {
    vertices: [
      [-6.108,12.617,-0.55],
      [-1.868,13.897,-0.55],
      [6.111,-12.575,-0.55],
      [1.9,-13.907,-0.55],
      [-3.195,2.969,-0.55],
      [2.977,-2.176,-0.55],
      [2.977,-2.176,2.629],
      [-6.108,12.617,2.558],
      [-3.195,2.969,2.614],
      [-1.366,3.97,14.456],
      [-1.366,3.97,2.602],
      [-3.195,2.969,14.431],
      [1.9,-13.907,14.561],
      [6.111,-12.575,14.621],
      [2.977,-2.176,14.542],
      [-1.868,13.897,2.536],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,0,4],
      [4,8,7],
      [8,11,10],
      [9,10,11],
      [12,3,2],
      [2,13,12],
      [6,14,13],
      [2,5,6],
      [6,13,2],
      [0,7,15],
      [15,1,0],
      [1,15,5],
      [6,5,15],
      [10,9,6],
      [14,6,9],
      [8,4,3],
      [8,12,11],
      [12,8,3],
      [7,8,10],
      [6,15,10],
      [7,10,15],
      [14,9,11],
      [12,13,14],
      [14,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.899,-13.921],[6.11,-12.59]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.74,0.72],[3.93,5.66,0.65],[6.67,8.41,0.65],[9.42,11.15,0.65],[12.16,13.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.53,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-keizersgracht-21-amsterdam",
  name: "Nieuwe Keizersgracht 21",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02812/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
