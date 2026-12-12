// Kloveniersburgwal 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182582",
  origin: [121755.44,487210.42],
  groundHeight: 43.717,
  groundSamplePoints: [[4.002,-2.959],[4.572,-1.959],[3.432,-3.959],[4.914,-3.479]],
  groundNapM: 0.727,
  parts: [
  {
    vertices: [
      [3.47,1.47,-0.55],
      [3.97,-0.291,-0.55],
      [1.69,-4.291,-0.55],
      [-4.45,-0.693,-0.55],
      [-1.597,4.259,-0.55],
      [3.97,-0.291,12.679],
      [3.47,1.47,12.786],
      [-4.45,-0.693,13.01],
      [1.69,-4.291,12.577],
      [-1.597,4.259,13.134],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [8,3,2],
      [3,8,7],
      [1,5,8],
      [8,2,1],
      [7,4,3],
      [4,7,9],
      [4,9,6],
      [6,0,4],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.689,-4.291],[3.97,-0.29]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.37,0.58],[7.27,9.16,0.58],[10.06,11.95,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.59,
    sill: true,
    ledge: 3.92,
    top: {"center":2.3,"width":3.53,"peak":14.98,"eave":12.44,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kloveniersburgwal-18-amsterdam",
  name: "Kloveniersburgwal 18",
  description: "De gevel aan de waterzijde is circa 4,61 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02947/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
