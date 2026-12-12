// Ben van Meerendonkstraat 148 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252094",
  origin: [129379.47,484658.11],
  groundHeight: 44.745,
  groundSamplePoints: [[-5.187,-5.904],[-6.208,-5.007],[-4.167,-6.802],[-5.881,-6.693]],
  groundNapM: 1.755,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.254,-6.683,-0.55],
      [-6.337,-3.095,-0.55],
      [2.247,6.682,-0.55],
      [5.757,3.594,-0.55],
      [6.348,3.101,-0.55],
      [-4.932,-1.496,-0.55],
      [-0.508,-4.698,-0.55],
      [-0.508,-4.698,9.532],
      [-0.508,-4.698,6.693],
      [6.348,3.101,9.66],
      [-2.254,-6.683,6.678],
      [5.757,3.594,9.663],
      [2.247,6.682,9.686],
      [-0.811,-4.558,9.532],
      [-0.811,-4.558,6.692],
      [-4.932,-1.496,9.551],
      [-4.932,-1.496,6.667],
      [-1.037,-4.792,6.69],
      [-1.037,-4.792,9.528],
      [-6.337,-3.095,6.655],
    ],
    faces: [
      [6,2,3],
      [3,4,6],
      [5,0,1],
      [2,6,5],
      [0,5,6],
      [4,9,8],
      [8,6,4],
      [7,8,9],
      [6,8,10],
      [10,0,6],
      [3,11,9],
      [9,4,3],
      [2,12,11],
      [11,3,2],
      [13,14,8],
      [8,7,13],
      [18,16,17],
      [16,18,15],
      [19,5,1],
      [5,19,16],
      [19,1,0],
      [0,10,19],
      [14,13,18],
      [18,17,14],
      [16,2,5],
      [16,15,12],
      [2,16,12],
      [10,8,17],
      [16,19,17],
      [14,17,8],
      [10,17,19],
      [7,9,11],
      [15,18,13],
      [11,12,13],
      [13,7,11],
      [15,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.337,-3.096],[-2.255,-6.685]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.04,0.72],[4.23,5.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.62,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-148-amsterdam",
  name: "Ben van Meerendonkstraat 148",
  description: "De gevel aan de waterzijde is circa 5,44 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04538/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
