// Keizersgracht 402 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174856",
  origin: [120737.87,486888.53],
  groundHeight: 44.028,
  groundSamplePoints: [[5.461,-0.317],[5.373,-1.763],[5.549,1.13],[6.509,-0.381]],
  groundNapM: 1.038,
  parts: [
  {
    vertices: [
      [4.29,2.643,-0.55],
      [3.937,-3.143,-0.55],
      [-4.29,-2.662,-0.55],
      [-3.939,3.117,-0.55],
      [4.117,-0.193,-0.55],
      [1.392,-2.994,-0.55],
      [-1.671,-2.815,-0.55],
      [-4.125,0.05,-0.55],
      [-4.125,0.05,12.97],
      [-4.29,-2.662,8.436],
      [-3.939,3.117,8.138],
      [4.29,2.643,8.354],
      [1.392,-2.994,8.059],
      [3.937,-3.143,7.89],
      [4.117,-0.193,12.824],
      [-1.671,-2.815,11.722],
      [-1.671,-2.815,8.262],
      [1.392,-2.994,11.724],
      [1.542,-0.799,11.731],
      [-1.536,-0.742,11.728],
    ],
    faces: [
      [5,4,1],
      [6,2,7],
      [4,3,0],
      [6,4,5],
      [4,6,7],
      [3,4,7],
      [9,7,2],
      [7,9,8],
      [10,3,7],
      [7,8,10],
      [3,10,0],
      [11,0,10],
      [13,5,1],
      [5,13,12],
      [4,14,13],
      [13,1,4],
      [12,6,5],
      [16,17,15],
      [6,12,16],
      [17,16,12],
      [12,18,17],
      [16,2,6],
      [2,16,9],
      [16,15,19],
      [0,11,4],
      [14,4,11],
      [15,17,19],
      [18,19,17],
      [19,9,16],
      [18,12,13],
      [9,19,8],
      [18,13,14],
      [18,8,19],
      [8,18,14],
      [11,10,14],
      [8,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.937,-3.128],[4.29,2.659]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.66,3.34,0.72],[4.57,6.21,0.58],[7.11,8.74,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.1,
    sill: true,
    ledge: 3.73,
    top: {"center":2.9,"width":4.72,"peak":12.82,"eave":8.95,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-402-amsterdam",
  name: "Keizersgracht 402",
  description: "De gevel aan de waterzijde is circa 5,8 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00787/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
