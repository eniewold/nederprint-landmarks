// Ben van Meerendonkstraat 136 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252054",
  origin: [129355.12,484679.5],
  groundHeight: 44.782,
  groundSamplePoints: [[-5.192,-5.909],[-6.204,-5.019],[-4.179,-6.797],[-5.885,-6.698]],
  groundNapM: 1.792,
  parts: [
  {
    vertices: [
      [-2.275,-6.671,-0.55],
      [-6.326,-3.115,-0.55],
      [2.273,6.679,-0.55],
      [5.775,3.595,-0.55],
      [6.326,3.128,-0.55],
      [-1.201,-5.448,-0.55],
      [-5.402,-2.062,-0.55],
      [-2.275,-6.671,6.643],
      [-1.201,-5.448,6.661],
      [-5.402,-2.062,9.506],
      [-5.402,-2.062,6.64],
      [-1.201,-5.448,9.525],
      [6.326,3.128,9.641],
      [5.775,3.595,9.638],
      [2.273,6.679,9.624],
      [-6.326,-3.115,6.625],
    ],
    faces: [
      [6,0,1],
      [6,2,3],
      [3,4,5],
      [0,6,5],
      [6,3,5],
      [5,8,7],
      [7,0,5],
      [9,10,8],
      [8,11,9],
      [3,13,4],
      [12,4,13],
      [2,14,3],
      [13,3,14],
      [10,2,6],
      [10,9,14],
      [2,10,14],
      [4,12,8],
      [8,5,4],
      [11,8,12],
      [15,1,0],
      [0,7,15],
      [15,6,1],
      [6,15,10],
      [14,9,13],
      [11,12,13],
      [11,13,9],
      [7,8,10],
      [10,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.326,-3.116],[-2.276,-6.672]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,5.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.59,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-136-amsterdam",
  name: "Ben van Meerendonkstraat 136",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04626/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
