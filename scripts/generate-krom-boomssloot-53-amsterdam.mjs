// Krom Boomssloot 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571630",
  origin: [121983.84,487146.82],
  groundHeight: 44.427,
  groundSamplePoints: [[-6.372,7.154],[-5.855,8.777],[-6.89,5.532],[-7.372,7.473]],
  groundNapM: 1.437,
  parts: [
  {
    vertices: [
      [-6.031,3.609,-0.55],
      [-4.052,9.989,-0.55],
      [7.163,-5.348,-0.55],
      [2.779,-8.555,-0.55],
      [-6.122,3.499,-0.55],
      [6.642,-5.73,-0.55],
      [3.38,-8.116,-0.55],
      [-5.004,6.918,-0.55],
      [3.38,-8.116,12.634],
      [3.38,-8.116,12.132],
      [3.206,-7.879,12.641],
      [6.642,-5.73,12.369],
      [-6.122,3.499,11.67],
      [2.779,-8.555,11.418],
      [7.163,-5.348,12.273],
      [-4.052,9.989,11.976],
      [-6.031,3.609,11.896],
      [-5.004,6.918,16.49],
      [6.642,-5.73,13.396],
      [6.285,-5.254,13.399],
      [3.806,-4.834,16.417],
    ],
    faces: [
      [0,6,4],
      [6,3,4],
      [7,1,2],
      [6,0,5],
      [0,7,2],
      [5,0,2],
      [9,10,8],
      [9,6,5],
      [5,11,9],
      [13,4,3],
      [4,13,12],
      [1,15,2],
      [14,2,15],
      [12,0,4],
      [0,12,16],
      [16,7,0],
      [7,16,17],
      [15,1,7],
      [7,17,15],
      [13,3,6],
      [9,8,13],
      [13,6,9],
      [11,18,19],
      [14,5,2],
      [11,14,18],
      [5,14,11],
      [13,8,10],
      [16,20,17],
      [10,12,13],
      [12,20,16],
      [20,12,10],
      [10,19,20],
      [19,10,9],
      [19,9,11],
      [17,20,19],
      [14,15,17],
      [19,18,14],
      [14,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.051,9.989],[-6.121,3.499]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,6.19,0.65],[7.2,9.19,0.65],[10.2,12.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.82,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "krom-boomssloot-53-amsterdam",
  name: "Krom Boomssloot 53",
  description: "De gevel aan de waterzijde is circa 6,81 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00884/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
