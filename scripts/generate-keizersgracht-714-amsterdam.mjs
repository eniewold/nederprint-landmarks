// Keizersgracht 714 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171024",
  origin: [121521.62,486252.65],
  groundHeight: 44.215,
  groundSamplePoints: [[0.741,5.166],[1.692,4.986],[0.936,6.197],[1.887,6.018]],
  groundNapM: 1.225,
  parts: [
  {
    vertices: [
      [-1.411,4.21,-0.55],
      [2.392,3.492,-0.55],
      [2.512,-3.277,-0.55],
      [-3.154,-3.482,-0.55],
      [-1.439,-3.42,-0.55],
      [0.739,3.805,-0.55],
      [0.739,3.805,12.582],
      [-1.411,4.21,9.617],
      [2.392,3.492,9.998],
      [-3.154,-3.482,8.713],
      [-1.439,-3.42,11.005],
      [-1.197,-2.434,15.021],
      [-1.197,-2.434,11.146],
      [-1.439,-3.42,15.307],
      [2.512,-3.277,9.213],
      [0.126,-2.625,12.959],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [9,3,4],
      [4,10,9],
      [11,12,10],
      [10,13,11],
      [1,8,14],
      [14,2,1],
      [9,0,3],
      [0,9,7],
      [14,4,2],
      [10,14,13],
      [4,14,10],
      [11,15,12],
      [8,6,15],
      [11,13,15],
      [14,8,15],
      [14,15,13],
      [12,15,6],
      [12,7,9],
      [9,10,12],
      [7,12,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.393,3.48],[-1.411,4.198]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.1,0.72],[4.18,5.65,0.58],[6.55,8.01,0.58],[8.91,10.38,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.74,
    sill: true,
    ledge: 3.34,
  },
  {
    line: [[2.512,-3.29],[2.393,3.48]],
    margin: 0.54,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.65,0.58],[4.73,6.65,0.58],[7.55,9.48,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-714-amsterdam",
  name: "Keizersgracht 714",
  description: "De gevel aan de waterzijde is circa 3,87 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00835/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
