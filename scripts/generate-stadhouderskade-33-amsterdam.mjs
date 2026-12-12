// Stadhouderskade 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166302",
  origin: [120703.93,486069.65],
  groundHeight: 43.235,
  groundSamplePoints: [[5.586,4.784],[6.247,5.6],[4.518,5.65],[3.449,6.515]],
  groundNapM: 0.245,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 5 m².",
  parts: [
  {
    vertices: [
      [1.532,6.326,-0.55],
      [5.805,2.865,-0.55],
      [-0.624,-5.073,-0.55],
      [-5.075,-1.83,-0.55],
      [-2.823,-3.47,-0.55],
      [3.666,4.598,-0.55],
      [3.666,4.598,12.126],
      [1.532,6.326,9.604],
      [5.805,2.865,9.63],
      [-5.075,-1.83,9.712],
      [-0.624,-5.073,9.799],
      [-2.823,-3.47,12.265],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [1,8,2],
      [10,2,8],
      [9,3,4],
      [4,11,9],
      [10,4,2],
      [4,10,11],
      [6,7,11],
      [9,11,7],
      [8,6,10],
      [11,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.805,2.87],[1.531,6.332]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.63,0.72],[4.71,6.62,0.58],[7.52,9.43,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.07,
    sill: true,
    ledge: 4.15,
    top: {"center":2.75,"width":4.42,"peak":12.52,"eave":9.92,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-33-amsterdam",
  name: "Stadhouderskade 33",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_00755/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
