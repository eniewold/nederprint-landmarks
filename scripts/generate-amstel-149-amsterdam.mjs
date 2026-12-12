// Amstel 149 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182142",
  origin: [122112.23,486065.95],
  groundHeight: 43.73,
  groundSamplePoints: [[-8.374,-2.802],[-8.808,-1.337],[-7.939,-4.267],[-9.38,-3.101]],
  groundNapM: 0.74,
  parts: [
  {
    vertices: [
      [-7.952,0.516,-0.55],
      [8.188,5.271,-0.55],
      [9.246,1.996,-0.55],
      [3.794,0.358,-0.55],
      [4.537,-2.062,-0.55],
      [-6.213,-5.344,-0.55],
      [4.423,0.548,-0.55],
      [3.339,3.843,-0.55],
      [9.246,1.996,13.323],
      [8.188,5.271,13.35],
      [4.423,0.548,13.355],
      [-6.213,-5.344,16.938],
      [4.537,-2.062,17.421],
      [3.794,0.358,17.369],
      [3.339,3.843,13.383],
      [4.423,0.548,17.397],
      [3.339,3.843,17.323],
      [-7.952,0.516,16.815],
    ],
    faces: [
      [1,2,6],
      [3,4,5],
      [3,0,7],
      [7,1,6],
      [0,3,5],
      [7,6,3],
      [1,9,8],
      [8,2,1],
      [8,6,2],
      [6,8,10],
      [11,5,4],
      [4,12,11],
      [3,13,4],
      [12,4,13],
      [7,14,9],
      [9,1,7],
      [14,16,10],
      [15,10,16],
      [17,0,5],
      [5,11,17],
      [0,17,14],
      [14,7,0],
      [16,14,17],
      [10,3,6],
      [10,15,13],
      [3,10,13],
      [8,9,10],
      [14,10,9],
      [11,12,13],
      [16,17,13],
      [13,15,16],
      [11,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.949,0.512],[-6.21,-5.348]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.7,0.72],[4.78,6.95,0.58],[7.85,10.03,0.58],[10.93,13.1,0.58],[14.0,16.18,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.82,
    sill: true,
    ledge: 4.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-149-amsterdam",
  name: "Amstel 149",
  description: "De gevel aan de waterzijde is circa 6,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_1255_Track03_Sphere_00004/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
