// Ben van Meerendonkstraat 152 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252052",
  origin: [129387.63,484650.93],
  groundHeight: 44.763,
  groundSamplePoints: [[-5.185,-5.9],[-6.201,-5.007],[-4.169,-6.793],[-5.878,-6.688]],
  groundNapM: 1.773,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.262,-6.671,-0.55],
      [-6.325,-3.1,-0.55],
      [2.262,6.668,-0.55],
      [5.782,3.574,-0.55],
      [6.341,3.115,-0.55],
      [1.475,-2.421,-0.55],
      [-2.955,0.735,-0.55],
      [-2.262,-6.671,6.615],
      [1.475,-2.421,6.693],
      [0.777,-1.807,9.544],
      [0.777,-1.807,6.693],
      [1.475,-2.421,9.542],
      [5.782,3.574,9.68],
      [2.262,6.668,9.69],
      [6.341,3.115,9.679],
      [-6.325,-3.1,6.617],
      [-2.955,0.735,6.687],
      [-2.955,0.735,9.543],
    ],
    faces: [
      [6,0,1],
      [5,6,2],
      [3,4,5],
      [0,6,5],
      [2,3,5],
      [5,8,7],
      [7,0,5],
      [11,10,8],
      [10,11,9],
      [2,13,12],
      [12,3,2],
      [4,14,8],
      [8,5,4],
      [11,8,14],
      [3,12,14],
      [14,4,3],
      [7,1,0],
      [1,7,15],
      [15,6,1],
      [6,15,16],
      [17,16,10],
      [10,9,17],
      [16,2,6],
      [16,17,13],
      [2,16,13],
      [7,8,10],
      [16,15,10],
      [7,10,15],
      [11,14,12],
      [13,17,9],
      [11,12,9],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.325,-3.1],[-2.262,-6.672]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,5.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.58,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-152-amsterdam",
  name: "Ben van Meerendonkstraat 152",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04540/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
