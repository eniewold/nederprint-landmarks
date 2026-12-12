// Lijnbaansgracht 310–311 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175474",
  origin: [121236.17,485927.92],
  groundHeight: 43.787,
  groundSamplePoints: [[-1.885,-5.548],[2.464,-6.025],[-6.234,-5.072],[-1.999,-6.592]],
  groundNapM: 0.797,
  parts: [
  {
    vertices: [
      [6.96,-5.145,-0.55],
      [-10.436,-3.24,-0.55],
      [-9.896,0.881,-0.55],
      [-8.522,0.702,-0.55],
      [-8.283,2.21,-0.55],
      [-2.645,1.616,-0.55],
      [-2.193,5.918,-0.55],
      [8.008,4.799,-0.55],
      [-10.436,-3.24,14.596],
      [6.96,-5.145,14.565],
      [-2.193,5.918,14.563],
      [-2.645,1.616,14.572],
      [8.008,4.799,14.546],
      [-8.283,2.21,14.582],
      [-8.522,0.702,14.585],
      [-9.896,0.881,14.587],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [5,1,3],
      [5,7,0],
      [1,5,0],
      [9,1,0],
      [1,9,8],
      [10,6,5],
      [5,11,10],
      [6,10,12],
      [12,7,6],
      [4,13,11],
      [11,5,4],
      [13,4,3],
      [3,14,13],
      [7,12,0],
      [9,0,12],
      [2,15,14],
      [14,3,2],
      [15,2,1],
      [1,8,15],
      [11,13,14],
      [12,10,11],
      [8,9,11],
      [14,15,8],
      [12,11,9],
      [11,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.436,-3.254],[6.96,-5.159]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.74,0.72],[3.93,5.66,0.65],[6.67,8.41,0.65],[9.42,11.15,0.65],[12.16,13.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.53,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-310311-amsterdam",
  name: "Lijnbaansgracht 310–311",
  description: "De gevel aan de waterzijde is circa 17,5 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00630/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
