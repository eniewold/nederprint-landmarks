// Wolbrantskerkweg 115 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062601",
  origin: [114848.9,485807.84],
  groundHeight: 42.344,
  groundSamplePoints: [[4.051,4.355],[4.645,2.517],[3.456,6.192],[3.051,4.032]],
  groundNapM: -0.646,
  parts: [
  {
    vertices: [
      [-1.182,-6.965,-0.55],
      [-5.184,5.427,-0.55],
      [0.579,7.277,-0.55],
      [2.956,-0.072,-0.55],
      [3.961,0.266,-0.55],
      [5.579,-4.794,-0.55],
      [-2.967,-1.438,-0.55],
      [2.917,0.048,-0.55],
      [-1.182,-6.965,10.15],
      [5.579,-4.794,10.282],
      [3.961,0.266,10.31],
      [-5.184,5.427,6.283],
      [-2.967,-1.438,6.292],
      [0.087,-1.033,10.234],
      [0.087,-1.033,6.288],
      [-2.967,-1.438,10.18],
      [0.579,7.277,6.273],
      [2.956,-0.072,10.29],
      [2.917,0.048,6.283],
      [2.917,0.048,10.291],
    ],
    faces: [
      [6,1,2],
      [3,4,5],
      [3,0,6],
      [6,2,7],
      [0,3,5],
      [6,7,3],
      [8,0,5],
      [5,9,8],
      [4,10,9],
      [9,5,4],
      [11,1,6],
      [6,12,11],
      [12,15,14],
      [13,14,15],
      [1,11,16],
      [16,2,1],
      [12,6,0],
      [12,8,15],
      [8,12,0],
      [18,19,17],
      [3,7,18],
      [18,17,3],
      [3,17,4],
      [10,4,17],
      [14,13,18],
      [19,18,13],
      [2,16,7],
      [18,7,16],
      [9,10,17],
      [15,8,13],
      [17,19,13],
      [9,13,8],
      [9,17,13],
      [12,14,11],
      [16,11,14],
      [18,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.575,-5.063],[0.59,7.253]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.84,0.72],[4.03,5.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.24,
    sill: false,
    ledge: 3.36,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "wolbrantskerkweg-115-amsterdam",
  name: "Wolbrantskerkweg 115",
  description: "De gevel aan de waterzijde is circa 12,94 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_01143/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
