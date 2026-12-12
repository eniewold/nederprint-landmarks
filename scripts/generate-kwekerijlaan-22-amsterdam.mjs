// Kwekerijlaan 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012139754",
  origin: [121925.14,491206.48],
  groundHeight: 44.565,
  groundSamplePoints: [[-4.814,-3.83],[-3.989,-4.864],[-5.639,-2.795],[-3.993,-3.175]],
  groundNapM: 1.575,
  parts: [
  {
    vertices: [
      [-4.587,-0.249,-0.55],
      [1.288,4.419,-0.55],
      [4.496,0.395,-0.55],
      [4.173,0.132,-0.55],
      [4.257,0.015,-0.55],
      [-1.287,-4.388,-0.55],
      [-4.587,-0.249,11.22],
      [-1.287,-4.388,11.246],
      [4.257,0.015,10.22],
      [4.173,0.132,10.218],
      [4.496,0.395,10.158],
      [1.288,4.419,10.132],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,0,5],
      [5,7,6],
      [8,5,4],
      [5,8,7],
      [3,9,4],
      [8,4,9],
      [10,3,2],
      [3,10,9],
      [1,11,2],
      [10,2,11],
      [0,6,11],
      [11,1,0],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.587,-0.264],[-1.287,-4.403]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.61,0.72],[3.8,5.36,0.65],[6.37,7.94,0.65],[8.95,10.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.15,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "kwekerijlaan-22-amsterdam",
  name: "Kwekerijlaan 22",
  description: "De gevel aan de waterzijde is circa 5,29 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01451/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
