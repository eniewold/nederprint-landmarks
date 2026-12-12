// Wim Noordhoekkade 624 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246592",
  origin: [129498.58,484558.64],
  groundHeight: 45.589,
  groundSamplePoints: [[6.965,4.1],[7.647,2.936],[6.283,5.263],[7.871,4.631]],
  groundNapM: 2.599,
  parts: [
  {
    vertices: [
      [4.268,5.647,-0.55],
      [7.147,1.08,-0.55],
      [-3.378,-5.099,-0.55],
      [-3.245,-5.323,-0.55],
      [-4.279,-5.921,-0.55],
      [-7.128,-1.041,-0.55],
      [-2.671,-4.683,-0.55],
      [-5.0,0.207,-0.55],
      [-4.279,-5.921,3.207],
      [-3.245,-5.323,3.171],
      [-7.128,-1.041,3.185],
      [4.268,5.647,8.982],
      [-5.0,0.207,3.109],
      [-5.0,0.207,8.876],
      [-4.265,-0.682,3.108],
      [-4.265,-0.682,8.876],
      [7.147,1.08,8.975],
      [-3.378,-5.099,3.169],
      [-2.671,-4.683,3.144],
      [-2.671,-4.683,8.862],
    ],
    faces: [
      [7,6,2],
      [2,3,4],
      [2,5,7],
      [7,0,1],
      [5,2,4],
      [6,7,1],
      [9,4,3],
      [4,9,8],
      [10,5,4],
      [4,8,10],
      [12,13,11],
      [0,7,12],
      [12,11,0],
      [15,12,14],
      [12,15,13],
      [0,11,16],
      [16,1,0],
      [5,10,12],
      [12,7,5],
      [18,2,6],
      [2,18,17],
      [2,17,3],
      [9,3,17],
      [15,14,18],
      [18,19,15],
      [18,6,1],
      [18,16,19],
      [16,18,1],
      [8,9,17],
      [12,10,14],
      [18,14,17],
      [8,17,10],
      [17,14,10],
      [11,13,15],
      [19,16,15],
      [11,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.165,1.09],[4.436,5.744]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.62,0.65],[6.63,8.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.93,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-624-amsterdam",
  name: "Wim Noordhoekkade 624",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02525/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
