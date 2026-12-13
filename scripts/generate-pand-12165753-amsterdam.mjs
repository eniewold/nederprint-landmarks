// Pand 12165753 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165753",
  origin: [122304.75,486048.18],
  groundHeight: 44.367,
  groundSamplePoints: [[2.336,-7.124],[-1.437,-8.374],[6.109,-5.875],[2.666,-8.121]],
  groundNapM: 1.377,
  parts: [
  {
    vertices: [
      [9.455,-3.34,-0.55],
      [-5.636,-8.338,-0.55],
      [-9.514,3.228,-0.55],
      [0.86,6.733,-0.55],
      [0.823,6.827,-0.55],
      [5.577,8.433,-0.55],
      [-5.636,-8.338,33.074],
      [9.455,-3.34,33.14],
      [0.823,6.827,33.015],
      [0.86,6.733,33.016],
      [5.577,8.433,33.036],
      [-9.514,3.228,32.971],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,0],
      [7,0,10],
      [2,11,3],
      [9,3,11],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.634,-8.342],[9.457,-3.344]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.67,0.562],[4.75,7.02,0.562],[7.92,10.19,0.562],[11.09,13.37,0.562],[14.27,16.54,0.562],[17.44,19.71,0.562],[20.61,22.88,0.562],[23.78,26.06,0.562],[26.96,29.23,0.562],[30.13,32.4,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: 33.04,
    sill: false,
    ledge: 4.19,
  },
  {
    line: [[9.457,-3.344],[5.58,8.43]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.66,0.51],[4.74,7.01,0.51],[7.91,10.18,0.51],[11.08,13.35,0.51],[14.25,16.52,0.51],[17.42,19.69,0.51],[20.59,22.86,0.51],[23.76,26.03,0.51],[26.93,29.2,0.51],[30.1,32.37,0.51]],
    depth: 0.34,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12165753-amsterdam",
  name: "Pand 12165753 (Amsterdam)",
  description: "Pand 12165753 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02799/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
