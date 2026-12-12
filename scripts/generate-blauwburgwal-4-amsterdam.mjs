// Blauwburgwal 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179587",
  origin: [121205.98,487757.51],
  groundHeight: 43.966,
  groundSamplePoints: [[-2.36,-3.475],[-1.31,-4.163],[-3.41,-2.788],[-2.936,-4.354]],
  groundNapM: 0.976,
  parts: [
  {
    vertices: [
      [-0.454,3.727,-0.55],
      [3.724,0.933,-0.55],
      [0.48,-3.736,-0.55],
      [-3.719,-0.986,-0.55],
      [-1.988,1.513,-0.55],
      [-1.441,2.302,-0.55],
      [2.028,2.067,-0.55],
      [2.235,-1.211,-0.55],
      [2.083,1.252,16.548],
      [2.083,1.252,17.746],
      [0.115,1.359,17.851],
      [3.724,0.933,15.724],
      [2.028,2.067,15.66],
      [2.028,2.067,17.719],
      [-1.988,1.513,19.196],
      [-3.719,-0.986,15.646],
      [0.48,-3.736,15.649],
      [2.235,-1.211,19.24],
      [-0.454,3.727,17.796],
      [-1.441,2.302,17.902],
    ],
    faces: [
      [5,0,6],
      [6,1,7],
      [4,2,3],
      [6,4,5],
      [4,6,7],
      [2,4,7],
      [8,9,10],
      [6,12,1],
      [11,1,12],
      [12,13,8],
      [9,8,13],
      [15,4,3],
      [4,15,14],
      [15,3,2],
      [2,16,15],
      [1,11,7],
      [17,7,11],
      [7,17,16],
      [16,2,7],
      [0,18,12],
      [12,6,0],
      [13,12,18],
      [19,5,4],
      [4,14,19],
      [18,0,5],
      [5,19,18],
      [15,16,14],
      [17,14,16],
      [9,13,10],
      [19,10,18],
      [13,18,10],
      [10,19,14],
      [11,12,8],
      [14,17,10],
      [11,8,17],
      [10,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.721,-0.971],[0.479,-3.721]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.55,0.72],[4.63,6.7,0.58],[7.6,9.66,0.58],[10.56,12.63,0.58],[13.53,15.6,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.24,
    sill: true,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "blauwburgwal-4-amsterdam",
  name: "Blauwburgwal 4",
  description: "De gevel aan de waterzijde is circa 5,02 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00963/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
