// Stellendamstraat 86–92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144903",
  origin: [127534.01,478572.07],
  groundHeight: 41.953,
  groundSamplePoints: [[0.005,9.584],[2.949,9.584],[-2.939,9.585],[0.006,10.634]],
  groundNapM: -1.037,
  parts: [
  {
    vertices: [
      [-5.882,8.236,-0.55],
      [5.894,8.234,-0.55],
      [5.881,-8.247,-0.55],
      [-5.879,-8.248,-0.55],
      [5.894,8.234,11.228],
      [-5.882,8.236,11.22],
      [5.881,-8.247,11.221],
      [-5.879,-8.248,11.213],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.893,8.233],[-5.883,8.236]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.61,0.72],[3.8,5.38,0.65],[6.39,7.96,0.65],[8.97,10.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.18,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "stellendamstraat-8692-amsterdam",
  name: "Stellendamstraat 86–92",
  description: "De gevel aan de waterzijde is circa 11,78 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_07-40-24_00501/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
