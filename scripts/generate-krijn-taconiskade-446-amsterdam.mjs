// Krijn Taconiskade 446 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247347",
  origin: [129037.56,485190.74],
  groundHeight: 44.508,
  groundSamplePoints: [[-9.429,8.283],[-7.609,10.356],[-11.248,6.21],[-10.218,8.976]],
  groundNapM: 1.518,
  parts: [
  {
    vertices: [
      [-4.624,11.403,-0.55],
      [11.818,-3.027,-0.55],
      [11.68,-3.191,-0.55],
      [11.923,-3.404,-0.55],
      [4.776,-11.533,-0.55],
      [-12.054,3.242,-0.55],
      [-4.914,11.378,-0.55],
      [-4.762,11.245,-0.55],
      [4.776,-11.533,9.004],
      [11.923,-3.404,9.002],
      [11.68,-3.191,9.001],
      [-4.914,11.378,8.99],
      [-12.054,3.242,8.992],
      [-4.762,11.245,8.991],
      [-4.624,11.403,8.99],
      [11.818,-3.027,9.001],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,2,4],
      [5,7,2],
      [3,9,4],
      [8,4,9],
      [2,10,3],
      [9,3,10],
      [11,6,5],
      [5,12,11],
      [12,5,4],
      [4,8,12],
      [6,11,7],
      [13,7,11],
      [14,0,7],
      [7,13,14],
      [1,15,10],
      [10,2,1],
      [0,14,1],
      [15,1,14],
      [8,9,10],
      [11,12,13],
      [15,14,13],
      [8,10,12],
      [10,15,13],
      [10,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.775,11.539],[-12.053,3.246]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.77,0.72],[3.96,5.63,0.65],[6.64,8.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.95,
    sill: false,
    ledge: 3.29,
  },
  {
    line: [[-12.053,3.246],[4.776,-11.529]],
    margin: 0.71,
    bays: 8,
    entrance: -1,
    storeys: [[0.53,2.77,0.65],[3.96,5.63,0.65],[6.64,8.31,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "krijn-taconiskade-446-amsterdam",
  name: "Krijn Taconiskade 446",
  description: "De gevel aan de waterzijde is circa 11,03 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00913/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
