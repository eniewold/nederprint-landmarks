// Marnixstraat 236 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170729",
  origin: [120214.59,487099.94],
  groundHeight: 44.824,
  groundSamplePoints: [[7.34,3.237],[7.841,2.074],[6.84,4.4],[8.304,3.652]],
  groundNapM: 1.834,
  parts: [
  {
    vertices: [
      [-6.768,-5.424,-0.55],
      [-5.469,0.537,-0.55],
      [5.1,5.016,-0.55],
      [5.735,3.543,-0.55],
      [5.736,3.349,-0.55],
      [5.849,3.277,-0.55],
      [7.102,0.365,-0.55],
      [-6.746,-5.476,-0.55],
      [4.009,4.554,-0.55],
      [-5.469,0.537,15.425],
      [-6.768,-5.424,15.571],
      [-6.746,-5.476,15.573],
      [5.735,3.543,13.149],
      [5.1,5.016,13.183],
      [7.102,0.365,15.538],
      [4.009,4.554,15.401],
      [5.736,3.349,13.286],
      [5.736,3.349,15.447],
      [4.067,4.41,15.405],
      [5.849,3.277,15.45],
    ],
    faces: [
      [4,8,3],
      [8,2,3],
      [4,5,6],
      [1,7,0],
      [6,8,4],
      [7,1,6],
      [8,6,1],
      [9,1,0],
      [0,10,9],
      [10,0,7],
      [7,11,10],
      [2,13,12],
      [12,3,2],
      [14,7,6],
      [7,14,11],
      [1,9,15],
      [15,8,1],
      [8,15,13],
      [13,2,8],
      [3,12,4],
      [16,4,12],
      [16,18,17],
      [16,17,19],
      [5,4,16],
      [16,19,5],
      [5,19,6],
      [14,6,19],
      [13,15,18],
      [16,12,18],
      [13,18,12],
      [10,11,9],
      [15,9,18],
      [19,17,14],
      [14,9,11],
      [17,18,14],
      [9,14,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.101,0.377],[5.099,5.029]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.5,0.65],[6.51,8.16,0.65],[9.17,10.82,0.65],[11.83,13.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.12,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-236-amsterdam",
  name: "Marnixstraat 236",
  description: "De gevel aan de waterzijde is circa 5,06 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00142/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
