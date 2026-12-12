// Oudezijds Voorburgwal 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178035",
  origin: [121838.34,487584.97],
  groundHeight: 43.95,
  groundSamplePoints: [[-5.389,3.476],[-6.014,2.578],[-4.764,4.373],[-6.25,4.076]],
  groundNapM: 0.96,
  parts: [
  {
    vertices: [
      [-5.385,1.121,-0.55],
      [-4.817,0.748,-0.55],
      [-4.748,2.036,-0.55],
      [-3.03,4.502,-0.55],
      [5.459,-0.827,-0.55],
      [3.137,-4.528,-0.55],
      [-5.53,0.912,-0.55],
      [3.336,0.505,-0.55],
      [0.645,-2.964,-0.55],
      [3.336,0.505,11.577],
      [3.336,0.505,8.948],
      [-3.03,4.502,11.747],
      [-4.748,2.036,11.785],
      [-4.817,0.748,11.783],
      [0.645,-2.964,8.852],
      [3.137,-4.528,8.809],
      [5.459,-0.827,8.911],
      [0.645,-2.964,11.637],
      [-5.53,0.912,11.802],
      [-5.385,1.121,11.798],
    ],
    faces: [
      [7,4,5],
      [1,8,6],
      [6,0,1],
      [1,2,3],
      [8,7,5],
      [7,8,1],
      [7,1,3],
      [3,11,10],
      [10,7,3],
      [9,10,11],
      [11,3,2],
      [2,12,11],
      [13,2,1],
      [2,13,12],
      [15,8,5],
      [8,15,14],
      [4,16,15],
      [15,5,4],
      [10,9,17],
      [17,14,10],
      [7,10,16],
      [16,4,7],
      [14,6,8],
      [14,17,18],
      [6,14,18],
      [19,0,6],
      [6,18,19],
      [0,19,13],
      [13,1,0],
      [14,15,10],
      [16,10,15],
      [11,12,13],
      [17,9,13],
      [19,18,13],
      [11,13,9],
      [17,13,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.031,4.499],[-5.531,0.909]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.26,0.72],[5.34,7.76,0.58],[8.66,11.07,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.71,
    sill: true,
    ledge: 4.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-5-amsterdam",
  name: "Oudezijds Voorburgwal 5",
  description: "De gevel aan de waterzijde is circa 4,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02015/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
