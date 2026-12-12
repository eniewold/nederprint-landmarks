// Snoekjesgracht 32–46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182909",
  origin: [121907.37,487034.56],
  groundHeight: 44.377,
  groundSamplePoints: [[4.666,1.79],[7.056,-3.463],[2.277,7.044],[5.622,2.225]],
  groundNapM: 1.387,
  parts: [
  {
    vertices: [
      [-8.174,9.496,-0.55],
      [-1.342,11.74,-0.55],
      [3.489,1.089,-0.55],
      [8.215,-9.276,-0.55],
      [1.239,-11.731,-0.55],
      [-4.835,1.965,-0.55],
      [-5.851,4.256,-0.55],
      [-8.174,9.496,14.63],
      [-5.851,4.256,10.352],
      [-5.851,4.256,14.624],
      [-4.835,1.965,14.621],
      [-4.835,1.965,7.392],
      [1.239,-11.731,14.605],
      [-1.342,11.74,14.541],
      [8.215,-9.276,14.513],
      [3.489,1.089,14.527],
      [-4.563,2.231,14.617],
      [-4.563,2.231,7.709],
      [-5.439,4.372,14.619],
      [-5.439,4.372,10.47],
      [-4.792,3.032,8.736],
      [-4.792,3.032,14.616],
    ],
    faces: [
      [2,3,4],
      [2,6,1],
      [6,0,1],
      [5,2,4],
      [6,2,5],
      [8,0,6],
      [8,9,7],
      [0,8,7],
      [11,5,4],
      [11,12,10],
      [12,11,4],
      [0,7,13],
      [13,1,0],
      [14,4,3],
      [4,14,12],
      [2,15,14],
      [14,3,2],
      [11,10,17],
      [16,17,10],
      [11,6,5],
      [6,11,8],
      [1,13,15],
      [15,2,1],
      [21,19,20],
      [19,21,18],
      [9,8,19],
      [19,18,9],
      [16,20,17],
      [20,16,21],
      [7,9,18],
      [15,13,21],
      [12,14,15],
      [16,10,15],
      [7,18,13],
      [12,15,10],
      [18,21,13],
      [21,16,15],
      [8,20,19],
      [20,8,11],
      [20,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.216,-9.276],[-1.341,11.739]],
    margin: 0.24,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,2.73,0.72],[3.92,5.65,0.65],[6.66,8.38,0.65],[9.39,11.11,0.65],[12.12,13.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.48,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "snoekjesgracht-3246-amsterdam",
  name: "Snoekjesgracht 32–46",
  description: "De gevel aan de waterzijde is circa 23,09 m breed met een uitstekende daklijst. Het model heeft 8 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track08_Sphere_00005/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
