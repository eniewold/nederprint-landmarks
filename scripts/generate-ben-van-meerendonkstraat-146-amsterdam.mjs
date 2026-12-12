// Ben van Meerendonkstraat 146 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252095",
  origin: [129375.4,484661.69],
  groundHeight: 44.709,
  groundSamplePoints: [[-5.187,-5.909],[-6.201,-5.018],[-4.172,-6.8],[-5.879,-6.698]],
  groundNapM: 1.719,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.267,-6.675,-0.55],
      [-6.325,-3.112,-0.55],
      [2.274,6.682,-0.55],
      [2.807,6.189,-0.55],
      [6.317,3.101,-0.55],
      [-2.744,0.966,-0.55],
      [1.355,-2.551,-0.55],
      [-2.744,0.966,9.728],
      [-2.744,0.966,6.758],
      [1.355,-2.551,6.742],
      [1.355,-2.551,9.663],
      [-2.267,-6.675,6.656],
      [2.807,6.189,9.9],
      [2.274,6.682,9.909],
      [6.317,3.101,9.843],
      [-6.325,-3.112,6.673],
    ],
    faces: [
      [5,2,3],
      [3,4,6],
      [5,0,1],
      [6,5,3],
      [0,5,6],
      [10,8,9],
      [8,10,7],
      [6,9,11],
      [11,0,6],
      [2,13,12],
      [12,3,2],
      [8,2,5],
      [8,7,13],
      [2,8,13],
      [3,12,14],
      [14,4,3],
      [11,1,0],
      [1,11,15],
      [4,14,9],
      [9,6,4],
      [10,9,14],
      [15,5,1],
      [5,15,8],
      [13,7,12],
      [10,14,12],
      [10,12,7],
      [11,9,8],
      [8,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.325,-3.113],[-2.267,-6.676]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.04,0.72],[4.23,5.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.63,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-146-amsterdam",
  name: "Ben van Meerendonkstraat 146",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02795/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
