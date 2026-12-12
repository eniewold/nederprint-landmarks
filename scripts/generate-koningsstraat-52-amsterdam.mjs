// Koningsstraat 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171394",
  origin: [121968.74,487248.61],
  groundHeight: 44.763,
  groundSamplePoints: [[3.87,2.002],[2.382,3.32],[5.357,0.683],[4.566,2.787]],
  groundNapM: 1.773,
  parts: [
  {
    vertices: [
      [-2.245,-1.903,-0.55],
      [-2.246,-1.838,-0.55],
      [-5.975,-1.95,-0.55],
      [-0.001,3.629,-0.55],
      [5.948,-1.646,-0.55],
      [-3.406,0.449,-0.55],
      [-1.648,2.091,-0.55],
      [2.677,-1.749,-0.55],
      [-1.734,-1.887,-0.55],
      [-2.246,-1.838,8.259],
      [-2.245,-1.903,8.258],
      [-1.734,-1.887,8.256],
      [-3.406,0.449,9.372],
      [-3.406,0.449,8.305],
      [-1.734,-1.887,8.459],
      [5.948,-1.646,9.212],
      [-0.001,3.629,9.276],
      [-5.975,-1.95,8.269],
      [-1.648,2.091,12.726],
      [2.677,-1.749,12.686],
    ],
    faces: [
      [1,2,5],
      [7,6,3],
      [3,4,7],
      [8,0,1],
      [8,5,6],
      [6,7,8],
      [5,8,1],
      [10,1,0],
      [1,10,9],
      [11,0,8],
      [0,11,10],
      [14,13,11],
      [13,14,12],
      [3,16,15],
      [15,4,3],
      [9,2,1],
      [2,9,17],
      [6,18,16],
      [16,3,6],
      [15,7,4],
      [7,15,19],
      [11,8,7],
      [11,19,14],
      [19,11,7],
      [13,12,18],
      [6,5,13],
      [13,18,6],
      [2,17,5],
      [13,5,17],
      [16,18,19],
      [19,15,16],
      [18,12,14],
      [14,19,18],
      [9,10,11],
      [13,17,9],
      [9,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.949,-1.646],[-0.001,3.629]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.8,3.86,0.72],[4.39,6.29,0.58],[7.19,9.08,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.0,
    sill: true,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "koningsstraat-52-amsterdam",
  name: "Koningsstraat 52",
  description: "De gevel aan de waterzijde is circa 7,95 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01113/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
