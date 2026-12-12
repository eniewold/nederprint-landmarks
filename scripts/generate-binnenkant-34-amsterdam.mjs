// Binnenkant 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181949",
  origin: [122188.64,487362.18],
  groundHeight: 44.532,
  groundSamplePoints: [[-5.791,-6.223],[-6.793,-5.318],[-4.788,-7.128],[-6.494,-7.003]],
  groundNapM: 1.542,
  parts: [
  {
    vertices: [
      [3.209,7.025,-0.55],
      [6.869,3.706,-0.55],
      [-2.881,-7.045,-0.55],
      [-6.89,-3.426,-0.55],
      [5.167,5.25,-0.55],
      [-4.917,-5.207,-0.55],
      [-4.917,-5.207,17.72],
      [-2.881,-7.045,15.436],
      [3.209,7.025,15.399],
      [-6.89,-3.426,15.484],
      [6.869,3.706,15.706],
      [5.167,5.25,17.62],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [8,0,3],
      [3,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,7],
      [7,2,1],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,11],
      [10,11,7],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.891,-3.411],[-2.881,-7.031]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.45,0.72],[4.53,6.53,0.58],[7.43,9.43,0.58],[10.33,12.33,0.58],[13.23,15.22,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.86,
    sill: true,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnenkant-34-amsterdam",
  name: "Binnenkant 34",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03978/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
