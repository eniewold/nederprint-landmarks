// Prinsengracht 584 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177158",
  origin: [121037.25,486167.82],
  groundHeight: 43.914,
  groundSamplePoints: [[2.561,7.171],[2.235,7.247],[2.888,7.095],[2.799,8.193]],
  groundNapM: 0.924,
  parts: [
  {
    vertices: [
      [0.245,-5.755,-0.55],
      [-2.845,-5.037,-0.55],
      [-0.461,5.219,-0.55],
      [1.324,4.805,-0.55],
      [1.601,6.002,-0.55],
      [2.907,5.698,-0.55],
      [-1.251,-5.407,-0.55],
      [1.118,4.851,-0.55],
      [-1.251,-5.407,10.847],
      [0.245,-5.755,7.976],
      [1.601,6.002,10.465],
      [1.324,4.805,10.466],
      [2.907,5.698,7.958],
      [-0.461,5.219,8.751],
      [-2.845,-5.037,8.716],
      [1.118,4.851,10.861],
    ],
    faces: [
      [7,1,2],
      [3,4,5],
      [3,0,6],
      [1,7,6],
      [0,3,5],
      [6,7,3],
      [9,6,0],
      [6,9,8],
      [10,4,3],
      [3,11,10],
      [4,10,12],
      [12,5,4],
      [5,12,0],
      [9,0,12],
      [14,2,1],
      [2,14,13],
      [2,13,7],
      [15,7,13],
      [14,1,6],
      [6,8,14],
      [7,15,11],
      [11,3,7],
      [14,15,13],
      [15,14,8],
      [12,10,11],
      [8,9,11],
      [11,15,8],
      [12,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.324,4.81],[-0.46,5.225]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.47,6.22,0.58],[7.12,8.87,0.58]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-584-amsterdam",
  name: "Prinsengracht 584",
  description: "De gevel aan de waterzijde is circa 1,83 m breed. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02520/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
