// Houtmankade 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172641",
  origin: [120798.73,488998.46],
  groundHeight: 44.115,
  groundSamplePoints: [[-7.023,2.235],[-7.455,0.879],[-6.59,3.59],[-8.023,2.554]],
  groundNapM: 1.125,
  parts: [
  {
    vertices: [
      [-4.871,4.538,-0.55],
      [6.605,0.883,-0.55],
      [4.877,-4.537,-0.55],
      [-6.6,-0.882,-0.55],
      [2.406,2.221,-0.55],
      [5.461,1.248,-0.55],
      [3.72,-4.169,-0.55],
      [0.121,-3.023,-0.55],
      [3.72,-4.169,15.956],
      [4.877,-4.537,13.845],
      [-4.871,4.538,15.745],
      [-6.6,-0.882,15.744],
      [0.121,-3.023,16.426],
      [0.121,-3.023,16.681],
      [6.605,0.883,13.892],
      [5.461,1.248,15.979],
      [2.406,2.221,16.378],
      [2.406,2.221,16.76],
    ],
    faces: [
      [2,5,1],
      [5,2,6],
      [0,7,3],
      [7,0,4],
      [5,6,4],
      [7,4,6],
      [9,6,2],
      [6,9,8],
      [11,0,3],
      [0,11,10],
      [11,3,7],
      [12,13,11],
      [11,7,12],
      [1,14,9],
      [9,2,1],
      [5,15,14],
      [14,1,5],
      [8,7,6],
      [7,8,12],
      [16,17,13],
      [13,12,16],
      [4,16,15],
      [15,5,4],
      [0,10,4],
      [16,4,10],
      [17,16,10],
      [8,9,14],
      [14,15,8],
      [12,8,16],
      [15,16,8],
      [11,13,10],
      [17,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.872,4.535],[-6.601,-0.886]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,6.16,0.65],[7.17,9.15,0.65],[10.16,12.14,0.65],[13.15,15.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.77,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-67-amsterdam",
  name: "Houtmankade 67",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00860/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
