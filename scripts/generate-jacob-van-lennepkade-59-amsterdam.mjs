// Jacob van Lennepkade 59 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158907",
  origin: [120071.06,486530.04],
  groundHeight: 43.657,
  groundSamplePoints: [[-3.344,7.125],[-4.601,6.539],[-2.087,7.71],[-3.787,8.077]],
  groundNapM: 0.667,
  parts: [
  {
    vertices: [
      [5.341,-4.623,-0.55],
      [0.178,-7.035,-0.55],
      [-5.287,4.742,-0.55],
      [-0.26,7.084,-0.55],
      [0.178,-7.035,15.852],
      [5.341,-4.623,15.844],
      [-0.26,7.084,16.723],
      [-5.287,4.742,16.73],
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
    line: [[-0.26,7.072],[-5.288,4.73]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.83,0.72],[5.35,8.22,0.58],[9.12,11.98,0.58],[12.88,15.75,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.67,
    sill: true,
    ledge: 5.07,
    top: {"center":2.77,"width":4.47,"peak":19.06,"eave":16.52,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-59-amsterdam",
  name: "Jacob van Lennepkade 59",
  description: "De gevel aan de waterzijde is circa 5,55 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01113/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
