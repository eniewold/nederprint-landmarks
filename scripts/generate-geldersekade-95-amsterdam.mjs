// Geldersekade 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171490",
  origin: [121936.55,487453.28],
  groundHeight: 44.878,
  groundSamplePoints: [[-4.926,2.112],[-5.328,0.804],[-4.524,3.419],[-5.929,2.421]],
  groundNapM: 1.888,
  parts: [
  {
    vertices: [
      [-4.228,-1.031,-0.55],
      [-4.134,-0.484,-0.55],
      [-4.275,-0.359,-0.55],
      [-2.831,4.333,-0.55],
      [-1.282,4.824,-0.55],
      [5.468,0.252,-0.55],
      [0.52,-5.217,-0.55],
      [2.895,-2.592,-0.55],
      [-3.622,1.763,-0.55],
      [-1.282,4.824,10.78],
      [-2.831,4.333,12.186],
      [-3.622,1.763,15.124],
      [-4.134,-0.484,12.211],
      [-4.228,-1.031,11.526],
      [5.468,0.252,11.073],
      [2.895,-2.592,15.351],
      [0.52,-5.217,10.559],
      [-4.275,-0.359,12.24],
    ],
    faces: [
      [7,4,5],
      [0,7,6],
      [7,0,1],
      [1,2,8],
      [4,8,3],
      [8,7,1],
      [4,7,8],
      [3,10,9],
      [9,4,3],
      [10,3,8],
      [8,11,10],
      [13,1,0],
      [1,13,12],
      [4,9,5],
      [14,5,9],
      [5,14,7],
      [15,7,14],
      [7,15,16],
      [16,6,7],
      [16,0,6],
      [0,16,13],
      [12,2,1],
      [2,12,17],
      [17,8,2],
      [8,17,11],
      [9,10,11],
      [15,14,9],
      [9,11,15],
      [12,11,17],
      [12,13,16],
      [16,11,12],
      [11,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.831,4.33],[-4.44,-0.9]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.5,6.4,0.58],[7.3,9.2,0.58],[10.1,12.0,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.64,
    sill: true,
    ledge: 3.94,
    top: {"center":2.74,"width":4.39,"peak":16.81,"eave":12.49,"form":"hals","depth":0.17},
  },
  {
    line: [[-4.44,-0.9],[0.52,-5.221]],
    margin: 0.53,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.16,0.58],[5.24,7.55,0.58],[8.45,10.76,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-95-amsterdam",
  name: "Geldersekade 95",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03681/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
