// Hobbemakade 74 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156365",
  origin: [120857.32,485151.63],
  groundHeight: 44.008,
  groundSamplePoints: [[7.419,0.806],[6.897,-0.797],[7.941,2.409],[8.417,0.481]],
  groundNapM: 1.018,
  parts: [
  {
    vertices: [
      [-6.757,1.366,-0.55],
      [7.178,4.416,-0.55],
      [5.09,-1.997,-0.55],
      [-5.511,-4.367,-0.55],
      [7.178,4.416,16.392],
      [-6.757,1.366,15.744],
      [5.09,-1.997,16.306],
      [-5.511,-4.367,15.813],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.091,-1.982],[7.179,4.43]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.56,0.72],[4.64,6.71,0.58],[7.61,9.68,0.58],[10.58,12.66,0.58],[13.56,15.63,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.27,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-74-amsterdam",
  name: "Hobbemakade 74",
  description: "De gevel aan de waterzijde is circa 6,74 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-59-09_00539/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
