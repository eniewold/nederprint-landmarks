// Brantasgracht 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151668",
  origin: [123526.71,488012.92],
  groundHeight: 43.603,
  groundSamplePoints: [[6.082,-1.783],[5.752,-2.906],[6.412,-0.661],[7.089,-2.08]],
  groundNapM: 0.613,
  parts: [
  {
    vertices: [
      [-4.129,3.661,-0.55],
      [5.45,0.849,-0.55],
      [4.13,-3.641,-0.55],
      [-5.447,-0.827,-0.55],
      [3.907,1.302,-0.55],
      [5.047,-0.524,-0.55],
      [0.936,-2.702,-0.55],
      [2.033,1.852,-0.55],
      [5.45,0.849,14.967],
      [3.907,1.302,13.771],
      [5.047,-0.524,13.712],
      [5.047,-0.524,14.903],
      [3.655,0.327,13.751],
      [4.13,-3.641,13.648],
      [-4.129,3.661,16.426],
      [-5.447,-0.827,16.409],
      [0.936,-2.702,13.713],
      [0.936,-2.702,16.482],
      [2.033,1.852,13.81],
      [2.033,1.852,16.496],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [7,3,0],
      [6,4,5],
      [3,7,6],
      [4,6,7],
      [4,9,1],
      [8,1,9],
      [10,11,12],
      [5,10,13],
      [13,2,5],
      [15,0,3],
      [0,15,14],
      [13,6,2],
      [6,13,16],
      [1,8,10],
      [10,5,1],
      [11,10,8],
      [18,19,17],
      [17,16,18],
      [16,3,6],
      [16,17,15],
      [3,16,15],
      [7,18,9],
      [9,4,7],
      [0,14,18],
      [18,7,0],
      [19,18,14],
      [9,12,8],
      [11,8,12],
      [13,10,12],
      [18,16,12],
      [12,9,18],
      [13,12,16],
      [15,17,19],
      [19,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.127,-3.647],[5.447,0.842]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.72],[4.42,6.6,0.65],[7.61,9.8,0.65],[10.81,13.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.64,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-14-amsterdam",
  name: "Brantasgracht 14",
  description: "De gevel aan de waterzijde is circa 4,68 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02466/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
