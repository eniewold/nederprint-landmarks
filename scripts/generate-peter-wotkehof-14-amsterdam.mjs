// Peter Wotkehof 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065252",
  origin: [128286.24,485687.74],
  groundHeight: 45.528,
  groundSamplePoints: [[2.975,3.426],[4.579,2.02],[1.372,4.833],[3.668,4.216]],
  groundNapM: 2.538,
  parts: [
  {
    vertices: [
      [1.128,-5.236,-0.55],
      [-5.284,0.391,-0.55],
      [-1.122,5.22,-0.55],
      [5.292,-0.406,-0.55],
      [3.184,-2.852,-0.55],
      [-3.223,2.783,-0.55],
      [3.184,-2.852,7.908],
      [5.292,-0.406,5.69],
      [-3.223,2.783,7.828],
      [-5.284,0.391,5.605],
      [-1.122,5.22,5.617],
      [1.128,-5.236,5.692],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.292,-0.402],[-1.122,5.225]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.7,0.72],[3.89,5.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.95,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-14-amsterdam",
  name: "Peter Wotkehof 14",
  description: "De gevel aan de waterzijde is circa 8,53 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_11-53-27_01338/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
