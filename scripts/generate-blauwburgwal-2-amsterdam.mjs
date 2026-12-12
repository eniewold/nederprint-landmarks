// Blauwburgwal 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179043",
  origin: [121210.12,487754.73],
  groundHeight: 44.094,
  groundSamplePoints: [[-2.43,-3.464],[-1.425,-4.174],[-3.435,-2.754],[-3.036,-4.321]],
  groundNapM: 1.104,
  parts: [
  {
    vertices: [
      [-0.416,3.714,-0.55],
      [3.67,0.98,-0.55],
      [0.361,-3.796,-0.55],
      [-3.66,-0.955,-0.55],
      [-2.045,1.367,-0.55],
      [-0.724,3.269,-0.55],
      [1.586,2.373,-0.55],
      [-1.629,-2.39,-0.55],
      [1.586,2.373,12.65],
      [-0.416,3.714,8.523],
      [3.67,0.98,8.234],
      [0.361,-3.796,8.23],
      [-2.045,1.367,8.391],
      [-3.66,-0.955,8.261],
      [-1.629,-2.39,12.519],
      [-0.724,3.269,8.498],
      [0.306,2.627,13.417],
      [0.306,2.627,10.578],
      [-0.724,3.269,13.429],
      [-2.045,1.367,13.527],
    ],
    faces: [
      [5,0,6],
      [7,1,2],
      [4,7,3],
      [4,5,6],
      [1,7,6],
      [7,4,6],
      [0,9,6],
      [8,6,9],
      [6,8,10],
      [10,1,6],
      [1,10,11],
      [11,2,1],
      [13,4,3],
      [4,13,12],
      [13,3,7],
      [7,14,13],
      [11,7,2],
      [7,11,14],
      [15,0,5],
      [0,15,9],
      [15,18,17],
      [16,17,18],
      [12,5,4],
      [15,19,18],
      [5,12,15],
      [19,15,12],
      [19,12,17],
      [17,16,19],
      [10,8,14],
      [14,11,10],
      [16,18,19],
      [17,12,13],
      [17,14,8],
      [17,9,15],
      [14,17,13],
      [9,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.661,-0.941],[0.359,-3.781]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.23,0.72],[4.31,5.95,0.58],[6.85,8.49,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.13,
    sill: true,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "blauwburgwal-2-amsterdam",
  name: "Blauwburgwal 2",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00962/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
