// George Sliekerkade 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012074743",
  origin: [128736.73,485043.28],
  groundHeight: 44.61,
  groundSamplePoints: [[-4.844,4.197],[-5.678,3.198],[-4.01,5.196],[-5.65,4.87]],
  groundNapM: 1.62,
  parts: [
  {
    vertices: [
      [5.542,-1.419,-0.55],
      [2.117,-5.324,-0.55],
      [-5.219,1.104,-0.55],
      [-5.169,1.165,-0.55],
      [-5.428,1.389,-0.55],
      [-4.696,2.247,-0.55],
      [-4.772,2.328,-0.55],
      [-2.14,5.326,-0.55],
      [2.117,-5.324,6.267],
      [5.542,-1.419,6.157],
      [-4.772,2.328,6.361],
      [-4.696,2.247,6.36],
      [-2.14,5.326,6.277],
      [-5.219,1.104,6.382],
      [-5.428,1.389,6.384],
      [-5.169,1.165,6.38],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [5,1,3],
      [0,5,7],
      [1,5,0],
      [0,9,1],
      [8,1,9],
      [11,6,5],
      [6,11,10],
      [12,7,6],
      [6,10,12],
      [8,2,1],
      [2,8,13],
      [7,12,9],
      [9,0,7],
      [11,5,4],
      [4,14,11],
      [15,3,2],
      [2,13,15],
      [15,4,3],
      [4,15,14],
      [12,10,11],
      [8,9,11],
      [15,13,8],
      [11,14,15],
      [12,11,9],
      [11,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.139,5.329],[-5.477,1.334]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.26,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "george-sliekerkade-10-amsterdam",
  name: "George Sliekerkade 10",
  description: "De gevel aan de waterzijde is circa 5,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00028/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
