// Alexanderplein 2–4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180602",
  origin: [123117.83,486260.58],
  groundHeight: 44.898,
  groundSamplePoints: [[4.407,3.214],[5.652,1.408],[3.161,5.019],[5.271,3.81]],
  groundNapM: 1.908,
  parts: [
  {
    vertices: [
      [-0.884,-4.379,-0.55],
      [-3.598,-5.308,-0.55],
      [-4.342,-3.132,-0.55],
      [-2.571,-1.918,-0.55],
      [-5.211,1.936,-0.55],
      [0.801,6.057,-0.55],
      [5.783,-1.165,-0.55],
      [-0.251,-5.301,-0.55],
      [-2.571,-1.918,17.756],
      [-4.342,-3.132,17.398],
      [-5.211,1.936,17.785],
      [0.801,6.057,18.998],
      [5.783,-1.165,18.948],
      [-3.598,-5.308,17.282],
      [-0.884,-4.379,17.737],
      [-0.251,-5.301,17.73],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [0,6,7],
      [0,2,3],
      [6,3,5],
      [6,0,3],
      [2,9,3],
      [8,3,9],
      [8,4,3],
      [4,8,10],
      [4,10,5],
      [11,5,10],
      [5,11,12],
      [12,6,5],
      [13,1,0],
      [0,14,13],
      [13,2,1],
      [2,13,9],
      [15,7,6],
      [6,12,15],
      [15,0,7],
      [0,15,14],
      [9,13,14],
      [11,10,8],
      [15,12,14],
      [8,9,14],
      [11,8,12],
      [8,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.787,-1.164],[0.804,6.058]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.52,6.54,0.58],[7.44,9.46,0.58],[10.36,12.39,0.58],[13.29,15.31,0.58],[16.21,18.24,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.88,
    sill: false,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderplein-24-amsterdam",
  name: "Alexanderplein 2–4",
  description: "De gevel aan de waterzijde is circa 8,77 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00344/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
