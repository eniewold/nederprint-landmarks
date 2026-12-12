// Huiswoudstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254409",
  origin: [129455.97,484914.33],
  groundHeight: 45.515,
  groundSamplePoints: [[-8.349,0.189],[-5.859,-4.747],[-10.839,5.126],[-9.286,-0.283]],
  groundNapM: 2.525,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [12.119,-10.705,-0.55],
      [1.389,-16.125,-0.55],
      [-0.926,-11.527,-0.55],
      [-0.556,-11.342,-0.55],
      [-1.793,-8.892,-0.55],
      [-2.165,-9.079,-0.55],
      [-12.124,10.666,-0.55],
      [-1.446,16.073,-0.55],
      [-1.446,16.073,17.099],
      [-12.124,10.666,17.057],
      [-2.165,-9.079,17.053],
      [-1.793,-8.892,17.054],
      [-0.556,-11.342,17.054],
      [-0.926,-11.527,17.052],
      [1.389,-16.125,17.051],
      [12.119,-10.705,17.093],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [4,7,0],
      [1,3,0],
      [7,4,6],
      [0,3,4],
      [6,9,7],
      [8,7,9],
      [10,6,5],
      [6,10,9],
      [10,5,4],
      [4,11,10],
      [11,4,3],
      [3,12,11],
      [2,13,3],
      [12,3,13],
      [14,1,0],
      [0,15,14],
      [14,2,1],
      [2,14,13],
      [7,8,15],
      [15,0,7],
      [13,14,12],
      [9,10,11],
      [15,8,11],
      [15,12,14],
      [9,11,8],
      [11,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-12.123,10.67],[1.389,-16.122]],
    margin: 0.24,
    bays: 10,
    entrance: 5,
    storeys: [[0.53,3.24,0.72],[4.43,6.66,0.65],[7.67,9.9,0.65],[10.91,13.14,0.65],[14.15,16.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.01,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "huiswoudstraat-1-amsterdam",
  name: "Huiswoudstraat 1",
  description: "De gevel aan de waterzijde is circa 30,01 m breed met een uitstekende daklijst. Het model heeft 10 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_07-52-16_00027/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
