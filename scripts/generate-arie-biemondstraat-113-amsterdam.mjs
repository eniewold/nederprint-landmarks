// Arie Biemondstraat 113 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185426",
  origin: [119579.51,486289.66],
  groundHeight: 43.266,
  groundSamplePoints: [[-1.59,3.846],[-3.444,3.076],[0.264,4.615],[-1.993,4.816]],
  groundNapM: 0.276,
  parts: [
  {
    vertices: [
      [4.789,-1.06,-0.55],
      [-2.628,-4.14,-0.55],
      [-4.781,1.049,-0.55],
      [2.635,4.127,-0.55],
      [3.577,1.859,-0.55],
      [-3.83,-1.242,-0.55],
      [4.789,-1.06,3.04],
      [3.577,1.859,6.841],
      [-3.83,-1.242,6.864],
      [-2.628,-4.14,3.091],
      [-4.781,1.049,3.969],
      [2.635,4.127,3.973],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [4,7,6],
      [6,0,4],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [11,3,10],
      [3,11,4],
      [7,4,11],
      [6,1,0],
      [1,6,9],
      [10,8,11],
      [7,11,8],
      [9,6,7],
      [7,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.635,4.138],[-4.78,1.06]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.9,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.54,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "arie-biemondstraat-113-amsterdam",
  name: "Arie Biemondstraat 113",
  description: "De gevel aan de waterzijde is circa 8,03 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00454/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
