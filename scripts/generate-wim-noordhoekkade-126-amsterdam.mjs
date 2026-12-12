// Wim Noordhoekkade 126 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241940",
  origin: [129426.96,484685.49],
  groundHeight: 45.28,
  groundSamplePoints: [[4.193,4.001],[3.587,5.034],[4.799,2.969],[5.098,4.533]],
  groundNapM: 2.29,
  parts: [
  {
    vertices: [
      [-1.141,-4.883,-0.55],
      [-4.784,-1.688,-0.55],
      [-3.832,-0.602,-0.55],
      [-3.605,-0.801,-0.55],
      [1.818,5.384,-0.55],
      [4.24,1.254,-0.55],
      [-3.431,-0.601,-0.55],
      [-1.308,-4.736,-0.55],
      [-1.141,-4.883,12.911],
      [4.24,1.254,12.832],
      [1.818,5.384,12.8],
      [-3.431,-0.601,9.71],
      [-3.431,-0.601,12.878],
      [-3.605,-0.801,9.7],
      [-3.832,-0.602,9.702],
      [-4.784,-1.688,9.647],
      [-1.308,-4.736,12.911],
      [-1.308,-4.736,9.629],
      [-1.075,-4.479,12.907],
      [-1.075,-4.479,9.642],
      [-0.61,-3.074,12.892],
      [-0.61,-3.074,9.696],
    ],
    faces: [
      [6,4,5],
      [5,0,7],
      [3,1,2],
      [7,6,5],
      [1,3,7],
      [6,7,3],
      [5,9,0],
      [8,0,9],
      [11,4,6],
      [11,12,10],
      [4,11,10],
      [4,10,5],
      [9,5,10],
      [2,14,13],
      [13,3,2],
      [13,6,3],
      [6,13,11],
      [15,2,1],
      [2,15,14],
      [17,7,0],
      [17,8,16],
      [8,17,0],
      [16,19,17],
      [19,16,18],
      [17,1,7],
      [1,17,15],
      [18,21,19],
      [21,18,20],
      [21,12,11],
      [12,21,20],
      [9,10,12],
      [16,8,18],
      [9,12,20],
      [18,8,20],
      [9,20,8],
      [17,19,21],
      [14,15,13],
      [21,11,13],
      [13,15,21],
      [17,21,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.24,1.253],[1.817,5.383]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.17,0.65],[7.18,9.15,0.65],[10.16,12.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.77,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-126-amsterdam",
  name: "Wim Noordhoekkade 126",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_01831/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
