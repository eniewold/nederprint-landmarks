// Bilderdijkkade 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156991",
  origin: [119861.72,486673.99],
  groundHeight: 44.503,
  groundSamplePoints: [[-3.021,-1.823],[-4.247,1.054],[-1.796,-4.701],[-3.987,-2.235]],
  groundNapM: 1.513,
  parts: [
  {
    vertices: [
      [0.673,-7.037,-0.55],
      [-4.23,4.47,-0.55],
      [-3.719,5.782,-0.55],
      [-0.715,7.177,-0.55],
      [4.528,-5.39,-0.55],
      [-0.008,-5.439,-0.55],
      [1.143,-6.837,-0.55],
      [-0.008,-5.439,16.474],
      [-0.008,-5.439,14.446],
      [0.996,-5.59,14.67],
      [0.996,-5.59,16.343],
      [-3.719,5.782,16.676],
      [-4.23,4.47,16.779],
      [-0.715,7.177,16.233],
      [4.528,-5.39,15.862],
      [1.143,-6.837,16.356],
      [1.143,-6.837,14.582],
      [0.673,-7.037,14.45],
    ],
    faces: [
      [3,5,1],
      [1,2,3],
      [5,4,6],
      [5,6,0],
      [5,3,4],
      [7,8,9],
      [9,10,7],
      [11,2,1],
      [1,12,11],
      [2,11,13],
      [13,3,2],
      [8,1,5],
      [8,7,12],
      [1,8,12],
      [3,13,14],
      [14,4,3],
      [16,6,4],
      [16,14,15],
      [14,16,4],
      [15,9,16],
      [9,15,10],
      [17,0,6],
      [6,16,17],
      [8,5,0],
      [0,17,8],
      [12,7,13],
      [13,11,12],
      [10,15,14],
      [10,13,7],
      [10,14,13],
      [16,9,17],
      [8,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.23,4.46],[0.672,-7.049]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.59,0.72],[4.67,6.77,0.58],[7.67,9.78,0.58],[10.68,12.78,0.58],[13.68,15.78,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.42,
    sill: false,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-69-amsterdam",
  name: "Bilderdijkkade 69",
  description: "De gevel aan de waterzijde is circa 12,51 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01718/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
