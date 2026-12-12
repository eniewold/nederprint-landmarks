// Wiborgeiland 177–193 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247676",
  origin: [120444.47,489767.37],
  groundHeight: 44.486,
  groundSamplePoints: [[10.322,3.265],[-6.693,-10.27]],
  groundNapM: 1.496,
  parts: [
  {
    vertices: [
      [-9.903,5.914,-0.55],
      [-0.351,13.892,-0.55],
      [12.501,-1.431,-0.55],
      [-3.892,-15.168,-0.55],
      [-5.818,-8.414,-0.55],
      [8.199,3.698,-0.55],
      [-9.903,5.914,18.41],
      [-5.818,-8.414,13.199],
      [-5.818,-8.414,16.541],
      [8.199,3.698,13.151],
      [8.199,3.698,16.589],
      [-3.892,-15.168,13.639],
      [-0.351,13.892,18.413],
      [12.501,-1.431,13.606],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [13,3,2],
      [3,13,11],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.892,-15.17],[12.501,-1.433]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.21,0.72],[4.4,6.56,0.65],[7.57,9.74,0.65],[10.75,12.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.55,
    sill: false,
    ledge: 3.73,
  },
  {
    line: [[-0.351,13.89],[-9.902,5.911]],
    margin: 0.71,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.9,0.65],[4.09,6.01,0.65],[7.02,8.93,0.65],[9.94,11.85,0.65],[12.86,14.77,0.65],[15.78,17.7,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wiborgeiland-177193-amsterdam",
  name: "Wiborgeiland 177–193",
  description: "De gevel aan de waterzijde is circa 21,39 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00961/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
