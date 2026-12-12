// Johan Coltermanpad 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239325",
  origin: [115329.77,488171.7],
  groundHeight: 42.315,
  groundSamplePoints: [[-0.143,7.619],[1.279,7.646],[-1.565,7.592],[-0.163,8.669]],
  groundNapM: -0.675,
  parts: [
  {
    vertices: [
      [2.729,6.328,-0.55],
      [2.984,-6.189,-0.55],
      [-2.739,-6.302,-0.55],
      [-2.959,6.22,-0.55],
      [2.933,-3.668,-0.55],
      [-2.782,-3.843,-0.55],
      [-2.739,-6.302,3.223],
      [2.984,-6.189,3.226],
      [-2.782,-3.843,3.139],
      [2.729,6.328,8.918],
      [-2.959,6.22,8.912],
      [-2.782,-3.843,8.772],
      [2.933,-3.668,3.139],
      [2.933,-3.668,8.778],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [6,2,1],
      [1,7,6],
      [8,5,2],
      [2,6,8],
      [3,10,0],
      [9,0,10],
      [8,3,5],
      [8,11,10],
      [3,8,10],
      [11,8,12],
      [12,13,11],
      [0,9,12],
      [12,4,0],
      [13,12,9],
      [4,12,1],
      [7,1,12],
      [10,11,13],
      [13,9,10],
      [8,6,7],
      [7,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.726,6.323],[-2.962,6.216]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.02,0.72],[3.85,5.49,0.65],[6.57,8.21,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.87,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-17-amsterdam",
  name: "Johan Coltermanpad 17",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003857/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
