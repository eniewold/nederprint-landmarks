// Bickersgracht 30 · pand 167841 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167841",
  origin: [121068.25,488649.84],
  groundHeight: 44.619,
  groundSamplePoints: [[-5.092,0.416],[-5.204,-0.994],[-4.979,1.826],[-6.138,0.5]],
  groundNapM: 1.629,
  parts: [
  {
    vertices: [
      [3.492,-3.176,-0.55],
      [-3.971,-2.509,-0.55],
      [-3.52,3.132,-0.55],
      [3.95,2.545,-0.55],
      [-3.951,-2.254,-0.55],
      [-2.94,3.086,-0.55],
      [3.727,-0.233,-0.55],
      [3.95,2.545,10.48],
      [-2.94,3.086,10.555],
      [-3.951,-2.254,10.533],
      [-3.951,-2.254,10.536],
      [-1.368,0.235,14.09],
      [-3.52,3.132,10.406],
      [3.492,-3.176,10.278],
      [3.727,-0.233,14.124],
      [-2.94,3.086,11.293],
      [-2.167,1.36,12.716],
      [-3.971,-2.509,10.204],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [5,3,6],
      [6,0,4],
      [4,5,6],
      [5,8,7],
      [7,3,5],
      [10,11,9],
      [12,2,4],
      [4,9,12],
      [6,14,13],
      [13,0,6],
      [3,7,6],
      [14,6,7],
      [15,16,8],
      [2,12,5],
      [8,5,12],
      [15,8,12],
      [17,4,1],
      [9,17,10],
      [4,17,9],
      [17,1,0],
      [0,13,17],
      [16,12,9],
      [9,11,16],
      [12,16,15],
      [8,16,7],
      [14,7,11],
      [16,11,7],
      [11,13,14],
      [13,11,10],
      [13,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.521,3.129],[-3.971,-2.511]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.51,3.49,0.72],[4.42,6.84,0.65],[7.85,10.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.18,
    sill: false,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-30-12167841-amsterdam",
  name: "Bickersgracht 30 · pand 167841",
  description: "De gevel aan de waterzijde is circa 5,66 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/27/TMX7316010203-002633/pano_0005_000025/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
