// Raamgracht 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178112",
  origin: [121782.12,486998.8],
  groundHeight: 43.583,
  groundSamplePoints: [[-3.649,-6.158],[-2.75,-6.461],[-4.548,-5.855],[-3.984,-7.153]],
  groundNapM: 0.593,
  parts: [
  {
    vertices: [
      [-5.016,-4.273,-0.55],
      [2.242,6.414,-0.55],
      [4.406,5.638,-0.55],
      [2.298,2.731,-0.55],
      [4.074,2.094,-0.55],
      [-1.419,-5.484,-0.55],
      [1.934,5.962,-0.55],
      [2.616,3.168,-0.55],
      [2.616,3.168,13.394],
      [4.406,5.638,13.399],
      [4.074,2.094,17.636],
      [2.298,2.731,17.244],
      [2.616,3.168,17.256],
      [2.242,6.414,13.765],
      [1.934,5.962,13.762],
      [-5.016,-4.273,16.635],
      [-1.419,-5.484,17.423],
      [1.934,5.962,16.837],
    ],
    faces: [
      [3,0,6],
      [6,1,2],
      [6,7,3],
      [3,4,5],
      [7,6,2],
      [0,3,5],
      [2,9,8],
      [8,7,2],
      [3,11,4],
      [10,4,11],
      [8,12,11],
      [3,7,8],
      [8,11,3],
      [1,13,9],
      [9,2,1],
      [14,1,6],
      [1,14,13],
      [15,0,5],
      [5,16,15],
      [14,6,0],
      [14,15,17],
      [15,14,0],
      [4,10,16],
      [16,5,4],
      [14,17,8],
      [12,8,17],
      [9,13,14],
      [14,8,9],
      [16,10,11],
      [17,15,11],
      [11,12,17],
      [16,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.016,-4.273],[-1.42,-5.485]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.68,0.72],[4.76,6.93,0.58],[7.83,9.99,0.58],[10.89,13.06,0.58],[13.96,16.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.76,
    sill: true,
    ledge: 4.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "raamgracht-25-amsterdam",
  name: "Raamgracht 25",
  description: "De gevel aan de waterzijde is circa 3,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00059/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
