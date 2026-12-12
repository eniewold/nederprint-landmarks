// Jacob Catskade 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164768",
  origin: [120373.06,488285.01],
  groundHeight: 44.102,
  groundSamplePoints: [[-1.757,5.033],[-3.018,4.544],[-0.496,5.521],[-2.136,6.012]],
  groundNapM: 1.112,
  parts: [
  {
    vertices: [
      [1.381,-4.848,-0.55],
      [-0.59,-5.6,-0.55],
      [-3.793,2.797,-0.55],
      [-3.46,2.921,-0.55],
      [-3.4,2.76,-0.55],
      [-1.83,3.371,-0.55],
      [-1.89,3.531,-0.55],
      [1.253,4.752,-0.55],
      [3.753,-1.802,-0.55],
      [0.668,-2.979,-0.55],
      [-1.89,3.531,15.681],
      [-1.83,3.371,15.67],
      [1.253,4.752,15.646],
      [3.753,-1.802,15.198],
      [-0.59,-5.6,15.128],
      [1.381,-4.848,15.106],
      [0.668,-2.979,15.233],
      [-3.4,2.76,15.687],
      [-3.46,2.921,15.698],
      [-3.793,2.797,15.702],
    ],
    faces: [
      [9,1,2],
      [2,3,4],
      [5,6,7],
      [5,8,9],
      [1,9,0],
      [8,5,7],
      [9,2,4],
      [4,5,9],
      [11,6,5],
      [6,11,10],
      [6,10,12],
      [12,7,6],
      [7,12,13],
      [13,8,7],
      [15,1,0],
      [1,15,14],
      [9,16,15],
      [15,0,9],
      [3,18,17],
      [17,4,3],
      [4,17,11],
      [11,5,4],
      [2,19,18],
      [18,3,2],
      [14,2,1],
      [2,14,19],
      [13,9,8],
      [9,13,16],
      [14,15,16],
      [18,19,17],
      [12,10,11],
      [16,13,11],
      [17,19,16],
      [12,11,13],
      [14,16,19],
      [16,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.253,4.751],[-3.792,2.797]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.44,0.72],[4.63,7.31,0.65],[8.32,10.99,0.65],[12.0,14.68,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.6,
    sill: false,
    ledge: 4.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-3-amsterdam",
  name: "Jacob Catskade 3",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00314/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
