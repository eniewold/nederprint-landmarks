// Jacob Catskade 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165359",
  origin: [120359.69,488274.97],
  groundHeight: 43.789,
  groundSamplePoints: [[-3.516,9.198],[-4.777,8.711],[-2.254,9.686],[-3.894,10.178]],
  groundNapM: 0.799,
  parts: [
  {
    vertices: [
      [-5.552,6.965,-0.55],
      [-0.507,8.915,-0.55],
      [5.555,-6.982,-0.55],
      [0.501,-8.91,-0.55],
      [-1.107,-4.695,-0.55],
      [5.158,-5.941,-0.55],
      [3.872,-2.568,-0.55],
      [-5.552,6.965,16.129],
      [-1.107,-4.695,3.669],
      [-1.107,-4.695,15.193],
      [2.179,-3.291,3.661],
      [2.179,-3.291,12.918],
      [2.179,-3.291,15.217],
      [0.501,-8.91,3.531],
      [5.555,-6.982,3.512],
      [5.158,-5.941,3.546],
      [3.872,-2.568,12.95],
      [3.872,-2.568,15.229],
      [-0.507,8.915,16.15],
      [5.158,-5.941,12.195],
    ],
    faces: [
      [6,0,1],
      [4,5,3],
      [5,2,3],
      [0,6,4],
      [5,4,6],
      [8,0,4],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [11,12,9],
      [8,11,9],
      [14,3,2],
      [3,14,13],
      [5,15,14],
      [14,2,5],
      [12,11,16],
      [16,17,12],
      [1,18,16],
      [16,6,1],
      [17,16,18],
      [0,7,1],
      [18,1,7],
      [6,16,15],
      [15,5,6],
      [19,15,16],
      [19,10,15],
      [10,19,11],
      [13,4,3],
      [4,13,8],
      [12,17,18],
      [7,9,12],
      [12,18,7],
      [19,16,11],
      [15,10,13],
      [13,14,15],
      [8,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.506,8.914],[-5.552,6.964]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.56,0.72],[4.75,7.54,0.65],[8.55,11.35,0.65],[12.36,15.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.07,
    sill: false,
    ledge: 4.36,
    top: {"center":2.7,"width":4.33,"peak":18.5,"eave":15.92,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-9-amsterdam",
  name: "Jacob Catskade 9",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00317/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
