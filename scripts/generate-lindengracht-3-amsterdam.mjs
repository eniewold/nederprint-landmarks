// Lindengracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177424",
  origin: [120987.42,488187.13],
  groundHeight: 43.717,
  groundSamplePoints: [[-2.325,5.509],[-1.697,6.758],[-2.59,6.525],[-0.804,6.99]],
  groundNapM: 0.727,
  parts: [
  {
    vertices: [
      [-2.879,3.981,-0.55],
      [0.693,4.911,-0.55],
      [2.888,-3.992,-0.55],
      [-0.695,-4.876,-0.55],
      [1.421,-4.354,-0.55],
      [-0.15,-4.741,-0.55],
      [-2.501,2.449,-0.55],
      [-1.088,4.448,-0.55],
      [-2.501,2.449,7.432],
      [-2.501,2.449,5.512],
      [-0.695,-4.876,7.316],
      [-2.879,3.981,5.596],
      [2.888,-3.992,5.509],
      [0.693,4.911,4.984],
      [-1.088,4.448,8.133],
      [-0.15,-4.741,5.877],
      [-0.15,-4.741,7.746],
      [1.421,-4.354,8.094],
    ],
    faces: [
      [6,4,5],
      [5,3,6],
      [6,0,7],
      [6,1,2],
      [4,6,2],
      [1,6,7],
      [9,6,3],
      [9,10,8],
      [10,9,3],
      [9,0,6],
      [0,9,11],
      [1,13,2],
      [12,2,13],
      [7,14,13],
      [13,1,7],
      [15,3,5],
      [15,16,10],
      [3,15,10],
      [9,8,15],
      [16,15,8],
      [15,5,4],
      [4,17,15],
      [0,11,7],
      [14,7,11],
      [12,4,2],
      [4,12,17],
      [8,10,16],
      [9,14,11],
      [17,9,15],
      [14,9,17],
      [12,13,14],
      [14,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.694,4.9],[-2.878,3.97]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.26,0.72],[4.34,5.61,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 6.25,
    sill: true,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-3-amsterdam",
  name: "Lindengracht 3",
  description: "De gevel aan de waterzijde is circa 3,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01581/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
