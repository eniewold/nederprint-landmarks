// Jacob van Lennepkade 207 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159795",
  origin: [119282.9,486202.48],
  groundHeight: 43.633,
  groundSamplePoints: [[-2.617,6.683],[-1.459,7.128],[-3.775,6.238],[-2.994,7.663]],
  groundNapM: 0.643,
  parts: [
  {
    vertices: [
      [4.452,-4.535,-0.55],
      [-0.178,-6.322,-0.55],
      [-4.449,4.522,-0.55],
      [0.184,6.301,-0.55],
      [0.587,5.276,-0.55],
      [-4.101,3.639,-0.55],
      [-2.005,5.366,14.429],
      [-2.005,5.366,16.143],
      [-0.04,5.046,16.169],
      [-4.101,3.639,16.159],
      [-4.101,3.639,16.027],
      [-0.178,-6.322,16.409],
      [-4.449,4.522,14.339],
      [0.587,5.276,16.17],
      [0.184,6.301,14.21],
      [4.452,-4.535,16.416],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,8,6],
      [10,5,1],
      [10,11,9],
      [11,10,1],
      [12,2,5],
      [5,10,12],
      [3,14,4],
      [13,4,14],
      [2,12,14],
      [14,3,2],
      [11,1,0],
      [0,15,11],
      [10,9,7],
      [7,6,10],
      [4,13,0],
      [15,0,13],
      [8,13,14],
      [12,10,6],
      [6,8,14],
      [14,12,6],
      [9,11,8],
      [8,7,9],
      [15,13,8],
      [15,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.183,6.313],[-4.449,4.533]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.86,0.72],[4.05,5.9,0.65],[6.91,8.76,0.65],[9.77,11.62,0.65],[12.63,14.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.12,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-207-amsterdam",
  name: "Jacob van Lennepkade 207",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00511/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
