// Johan Huijsenstraat 17–21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098404",
  origin: [129165.16,484838.39],
  groundHeight: 46.179,
  groundSamplePoints: [[-0.754,-7.669],[0.035,-8.361]],
  groundNapM: 3.189,
  parts: [
  {
    vertices: [
      [10.482,7.171,-0.55],
      [-5.892,-11.472,-0.55],
      [-10.595,-7.343,-0.55],
      [-0.917,3.741,-0.55],
      [5.73,11.287,-0.55],
      [5.913,11.128,-0.55],
      [6.057,11.289,-0.55],
      [10.375,7.508,-0.55],
      [10.253,7.369,-0.55],
      [-5.892,-11.472,12.219],
      [10.482,7.171,12.197],
      [-10.595,-7.343,12.229],
      [-0.917,3.741,12.217],
      [5.913,11.128,12.207],
      [5.73,11.287,12.208],
      [6.057,11.289,12.207],
      [10.253,7.369,12.197],
      [10.375,7.508,12.197],
    ],
    faces: [
      [3,1,2],
      [5,3,4],
      [8,6,7],
      [3,0,1],
      [8,3,5],
      [6,8,5],
      [0,3,8],
      [0,10,1],
      [9,1,10],
      [9,2,1],
      [2,9,11],
      [12,3,2],
      [2,11,12],
      [4,14,13],
      [13,5,4],
      [5,15,6],
      [15,5,13],
      [7,17,16],
      [16,8,7],
      [8,16,10],
      [10,0,8],
      [6,15,17],
      [17,7,6],
      [14,4,3],
      [3,12,14],
      [17,15,16],
      [9,10,12],
      [12,11,9],
      [13,14,12],
      [13,16,15],
      [16,12,10],
      [16,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.595,-7.344],[-5.892,-11.473]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.88,0.65],[6.89,8.71,0.65],[9.72,11.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.18,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-huijsenstraat-1721-amsterdam",
  name: "Johan Huijsenstraat 17–21",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00088/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
