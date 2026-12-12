// Bickersgracht 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176033",
  origin: [121075.16,488736.65],
  groundHeight: 44.592,
  groundSamplePoints: [[-4.28,0.434],[-4.172,1.546],[-4.387,-0.679],[-5.325,0.535]],
  groundNapM: 1.602,
  parts: [
  {
    vertices: [
      [2.716,-2.529,-0.55],
      [-3.151,-1.919,-0.55],
      [-2.721,2.531,-0.55],
      [3.156,1.936,-0.55],
      [2.95,-0.147,-0.55],
      [-2.808,1.629,-0.55],
      [2.95,-0.147,12.385],
      [3.156,1.936,11.399],
      [-2.808,1.629,11.822],
      [-3.151,-1.919,11.39],
      [-2.721,2.531,11.394],
      [2.716,-2.529,12.095],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.721,2.529],[-3.151,-1.921]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.7,0.72],[3.89,5.55,0.65],[6.56,8.22,0.65],[9.23,10.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.53,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-58-amsterdam",
  name: "Bickersgracht 58",
  description: "De gevel aan de waterzijde is circa 4,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00162/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
