// Albardagracht 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240135",
  origin: [115231.21,488241.75],
  groundHeight: 42.751,
  groundSamplePoints: [[0.127,-6.004],[-1.226,-6.032],[1.481,-5.976],[0.149,-7.053]],
  groundNapM: -0.239,
  parts: [
  {
    vertices: [
      [2.81,-4.593,-0.55],
      [-2.603,-4.706,-0.55],
      [-2.803,4.595,-0.55],
      [2.611,4.71,-0.55],
      [2.734,-1.062,-0.55],
      [-2.664,-1.883,-0.55],
      [-2.664,-1.883,9.037],
      [-2.664,-1.883,6.042],
      [2.734,-1.062,6.071],
      [2.734,-1.062,9.016],
      [2.81,-4.593,6.055],
      [-2.803,4.595,9.052],
      [2.611,4.71,9.03],
      [-2.603,-4.706,6.029],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,7,8],
      [8,9,6],
      [4,8,10],
      [10,0,4],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,12],
      [12,3,2],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [13,5,1],
      [5,13,7],
      [13,1,0],
      [0,10,13],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.607,-4.71],[2.806,-4.598]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.0,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-92-amsterdam",
  name: "Albardagracht 92",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02158/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
