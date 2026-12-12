// Jacob van Lennepkade 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153487",
  origin: [120040.58,486517.31],
  groundHeight: 44.053,
  groundSamplePoints: [[-2.806,5.954],[-4.108,5.355],[-1.503,6.553],[-3.245,6.908]],
  groundNapM: 1.063,
  parts: [
  {
    vertices: [
      [4.879,-3.479,-0.55],
      [-0.418,-5.896,-0.55],
      [-4.846,3.541,-0.55],
      [0.365,5.938,-0.55],
      [-0.418,-5.896,15.676],
      [4.879,-3.479,15.713],
      [0.365,5.938,16.0],
      [-4.846,3.541,15.963],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.364,5.926],[-4.847,3.529]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.47,0.72],[4.55,6.56,0.58],[7.46,9.47,0.58],[10.37,12.37,0.58],[13.27,15.28,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.92,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-71-amsterdam",
  name: "Jacob van Lennepkade 71",
  description: "De gevel aan de waterzijde is circa 5,74 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01107/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
