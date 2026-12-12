// Oudezijds Voorburgwal 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178039",
  origin: [121764.26,487556.08],
  groundHeight: 44.404,
  groundSamplePoints: [[4.373,-2.696],[4.993,-1.64],[3.753,-3.752],[5.279,-3.228]],
  groundNapM: 1.414,
  parts: [
  {
    vertices: [
      [1.97,-4.12,-0.55],
      [1.108,-3.547,-0.55],
      [-4.406,-0.123,-0.55],
      [-2.024,4.148,-0.55],
      [4.449,0.102,-0.55],
      [-3.197,2.046,-0.55],
      [3.231,-1.972,-0.55],
      [3.231,-1.972,15.623],
      [4.449,0.102,12.75],
      [-2.024,4.148,12.817],
      [-3.197,2.046,15.689],
      [-4.406,-0.123,12.635],
      [1.108,-3.547,12.601],
      [1.97,-4.12,12.556],
    ],
    faces: [
      [4,5,3],
      [5,4,6],
      [6,0,1],
      [5,1,2],
      [5,6,1],
      [4,8,6],
      [7,6,8],
      [3,9,8],
      [8,4,3],
      [9,3,5],
      [5,10,9],
      [12,2,1],
      [2,12,11],
      [13,1,0],
      [1,13,12],
      [6,7,13],
      [13,0,6],
      [11,5,2],
      [5,11,10],
      [8,9,7],
      [10,7,9],
      [10,11,12],
      [12,13,7],
      [7,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.969,-4.124],[4.449,0.099]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.36,0.72],[4.44,6.5,0.58],[7.4,9.47,0.58],[10.37,12.43,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.35,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-50-amsterdam",
  name: "Oudezijds Voorburgwal 50",
  description: "De gevel aan de waterzijde is circa 4,9 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01996/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
