// Jacob Catskade 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163851",
  origin: [120288.5,488336.28],
  groundHeight: 43.6,
  groundSamplePoints: [[3.206,-8.035],[4.259,-7.631],[2.153,-8.439],[3.582,-9.016]],
  groundNapM: 0.61,
  parts: [
  {
    vertices: [
      [0.617,-7.583,-0.55],
      [-5.114,7.345,-0.55],
      [-3.058,8.134,-0.55],
      [-1.976,5.315,-0.55],
      [0.179,6.143,-0.55],
      [4.827,-5.967,-0.55],
      [-4.042,4.555,-0.55],
      [0.179,6.143,16.182],
      [-1.976,5.315,13.872],
      [-1.976,5.315,16.188],
      [-2.14,5.177,13.871],
      [-2.14,5.177,16.192],
      [-3.058,8.134,13.759],
      [4.827,-5.967,16.769],
      [-5.114,7.345,13.723],
      [0.617,-7.583,16.78],
      [-4.042,4.555,13.835],
      [-4.042,4.555,16.192],
    ],
    faces: [
      [3,4,5],
      [3,0,6],
      [6,1,2],
      [0,3,5],
      [6,2,3],
      [8,9,7],
      [4,3,8],
      [8,7,4],
      [10,11,9],
      [9,8,10],
      [2,12,3],
      [8,3,12],
      [4,7,5],
      [13,5,7],
      [1,14,2],
      [12,2,14],
      [13,0,5],
      [0,13,15],
      [16,17,10],
      [11,10,17],
      [14,1,6],
      [6,16,14],
      [16,6,0],
      [16,15,17],
      [15,16,0],
      [8,12,10],
      [16,10,14],
      [12,14,10],
      [7,9,11],
      [15,13,11],
      [11,17,15],
      [7,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.617,-7.583],[4.828,-5.967]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.67,0.72],[4.75,6.91,0.58],[7.81,9.97,0.58],[10.87,13.02,0.58],[13.92,16.08,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.72,
    sill: true,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-34-amsterdam",
  name: "Jacob Catskade 34",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02088/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
