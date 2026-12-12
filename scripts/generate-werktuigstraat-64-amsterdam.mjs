// Werktuigstraat 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249209",
  origin: [121817.75,491241.37],
  groundHeight: 44.262,
  groundSamplePoints: [[1.346,4.794],[0.28,5.089],[2.412,4.498],[1.626,5.805]],
  groundNapM: 1.272,
  parts: [
  {
    vertices: [
      [-3.145,-2.852,-0.55],
      [-1.45,3.039,-0.55],
      [-0.804,2.936,-0.55],
      [-0.566,3.938,-0.55],
      [3.118,2.917,-0.55],
      [1.189,-4.052,-0.55],
      [-3.145,-2.852,6.733],
      [1.189,-4.052,6.81],
      [-0.804,2.936,6.852],
      [-1.45,3.039,6.839],
      [-0.566,3.938,6.869],
      [3.118,2.917,6.934],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,0],
      [5,2,4],
      [6,0,5],
      [5,7,6],
      [1,9,2],
      [8,2,9],
      [8,3,2],
      [3,8,10],
      [4,11,7],
      [7,5,4],
      [3,10,4],
      [11,4,10],
      [6,1,0],
      [1,6,9],
      [11,10,8],
      [6,7,8],
      [8,9,6],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.117,2.902],[-1.146,4.083]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.15,0.72],[4.34,6.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.86,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "werktuigstraat-64-amsterdam",
  name: "Werktuigstraat 64",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02403/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
