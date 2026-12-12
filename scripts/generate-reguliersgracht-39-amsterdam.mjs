// Reguliersgracht 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178681",
  origin: [121558.32,486310.37],
  groundHeight: 44.547,
  groundSamplePoints: [[-4.386,-0.682],[-4.345,-1.707],[-5.435,-0.724],[-5.395,-1.748]],
  groundNapM: 1.557,
  parts: [
  {
    vertices: [
      [-3.118,1.432,-0.55],
      [3.152,2.091,-0.55],
      [3.804,-0.491,-0.55],
      [-2.956,-2.665,-0.55],
      [-3.035,-0.692,-0.55],
      [3.499,0.718,-0.55],
      [-3.118,1.432,8.328],
      [-3.035,-0.692,11.27],
      [3.152,2.091,8.567],
      [3.499,0.718,10.637],
      [3.499,0.718,10.52],
      [3.006,0.571,10.633],
      [-2.956,-2.665,8.699],
      [3.804,-0.491,8.965],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [10,11,9],
      [1,8,5],
      [10,5,8],
      [12,4,3],
      [4,12,7],
      [12,3,2],
      [2,13,12],
      [10,9,13],
      [2,5,13],
      [10,13,5],
      [7,11,6],
      [8,6,11],
      [10,8,11],
      [13,9,11],
      [11,7,12],
      [12,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.118,1.42],[-2.956,-2.678]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.27,0.72],[4.35,6.03,0.58],[6.93,8.6,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.24,
    sill: true,
    ledge: 3.79,
    top: {"center":2.05,"width":3.02,"peak":13.83,"eave":9.09,"form":"hals","depth":0.17},
  },
  {
    line: [[-2.956,-2.678],[3.805,-0.504]],
    margin: 0.57,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.34,0.58],[4.42,6.14,0.58],[7.04,8.76,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-39-amsterdam",
  name: "Reguliersgracht 39",
  description: "De gevel aan de waterzijde is circa 4,1 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02042/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
