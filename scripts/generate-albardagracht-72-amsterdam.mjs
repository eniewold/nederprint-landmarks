// Albardagracht 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240145",
  origin: [115348.31,488244.13],
  groundHeight: 42.746,
  groundSamplePoints: [[0.123,-5.999],[-1.297,-6.029],[1.543,-5.968],[0.145,-7.048]],
  groundNapM: -0.244,
  parts: [
  {
    vertices: [
      [2.744,4.717,-0.55],
      [2.938,-4.584,-0.55],
      [-2.743,-4.706,-0.55],
      [-2.941,4.6,-0.55],
      [2.862,-0.947,-0.55],
      [-2.81,-1.545,-0.55],
      [-2.743,-4.706,6.009],
      [2.938,-4.584,6.016],
      [-2.81,-1.545,6.049],
      [2.744,4.717,9.003],
      [-2.941,4.6,9.094],
      [-2.81,-1.545,9.089],
      [2.862,-0.947,6.062],
      [2.862,-0.947,8.998],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [6,2,1],
      [1,7,6],
      [6,5,2],
      [5,6,8],
      [3,10,9],
      [9,0,3],
      [8,3,5],
      [8,11,10],
      [3,8,10],
      [13,8,12],
      [8,13,11],
      [0,9,12],
      [12,4,0],
      [13,12,9],
      [4,12,7],
      [7,1,4],
      [10,11,13],
      [13,9,10],
      [8,6,7],
      [7,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.746,-4.71],[2.934,-4.588]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.98,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-72-amsterdam",
  name: "Albardagracht 72",
  description: "De gevel aan de waterzijde is circa 5,68 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02181/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
