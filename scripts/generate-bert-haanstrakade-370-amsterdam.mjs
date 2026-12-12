// Bert Haanstrakade 370 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247540",
  origin: [128568.82,485604.68],
  groundHeight: 44.677,
  groundSamplePoints: [[-5.485,-6.292],[-4.365,-7.277],[-6.606,-5.308],[-6.178,-7.081]],
  groundNapM: 1.687,
  parts: [
  {
    vertices: [
      [-2.353,-7.252,-0.55],
      [-6.834,-3.312,-0.55],
      [2.328,7.24,-0.55],
      [6.836,3.312,-0.55],
      [-6.834,-3.312,12.678],
      [-2.353,-7.252,12.667],
      [6.836,3.312,12.77],
      [2.328,7.24,12.782],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.835,-3.309],[-2.353,-7.248]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.1,0.65],[7.11,9.05,0.65],[10.06,11.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.63,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "bert-haanstrakade-370-amsterdam",
  name: "Bert Haanstrakade 370",
  description: "De gevel aan de waterzijde is circa 5,97 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00714/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
