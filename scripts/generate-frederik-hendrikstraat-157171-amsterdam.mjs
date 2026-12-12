// Frederik Hendrikstraat 157–171 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128263",
  origin: [119910.86,487358.87],
  groundHeight: 44.634,
  groundSamplePoints: [[1.416,-5.136],[-1.114,-5.979],[3.946,-4.294],[1.748,-6.133]],
  groundNapM: 1.644,
  parts: [
  {
    vertices: [
      [5.85,-2.323,-0.55],
      [-4.071,-5.543,-0.55],
      [-4.2,-5.193,-0.55],
      [-5.49,-3.792,-0.55],
      [-5.84,-3.633,-0.55],
      [-1.86,5.997,-0.55],
      [-1.77,5.948,-0.55],
      [-1.654,6.179,-0.55],
      [4.104,3.827,-0.55],
      [6.05,-2.172,-0.55],
      [5.83,-2.232,-0.55],
      [-5.84,-3.633,13.845],
      [-5.49,-3.792,13.845],
      [-1.654,6.179,13.795],
      [-1.77,5.948,13.796],
      [4.104,3.827,13.798],
      [-4.071,-5.543,13.851],
      [5.85,-2.323,13.824],
      [-4.2,-5.193,13.85],
      [-1.86,5.997,13.796],
      [6.05,-2.172,13.823],
      [5.83,-2.232,13.823],
    ],
    faces: [
      [0,1,2],
      [6,4,5],
      [6,7,8],
      [8,9,10],
      [10,0,2],
      [4,6,3],
      [2,8,10],
      [8,2,3],
      [8,3,6],
      [11,4,3],
      [3,12,11],
      [13,7,6],
      [6,14,13],
      [7,13,8],
      [15,8,13],
      [17,1,0],
      [1,17,16],
      [18,2,1],
      [1,16,18],
      [19,14,5],
      [6,5,14],
      [19,5,4],
      [4,11,19],
      [8,15,9],
      [20,9,15],
      [21,10,9],
      [9,20,21],
      [12,3,2],
      [2,18,12],
      [10,21,0],
      [17,0,21],
      [18,16,17],
      [19,11,14],
      [15,13,14],
      [21,20,15],
      [18,17,21],
      [12,14,11],
      [21,15,18],
      [12,18,15],
      [14,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.071,-5.541],[6.05,-2.17]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.81,3.54,0.72],[4.73,6.96,0.65],[7.97,10.19,0.65],[11.2,13.43,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.79,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "frederik-hendrikstraat-157171-amsterdam",
  name: "Frederik Hendrikstraat 157–171",
  description: "De gevel aan de waterzijde is circa 10,67 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_02581/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
