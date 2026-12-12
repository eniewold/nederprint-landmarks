// Lijnbaansgracht 297 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171977",
  origin: [121010.46,486051.29],
  groundHeight: 43.673,
  groundSamplePoints: [[-7.503,-9.384],[-8.717,-8.414],[-6.289,-10.354],[-8.158,-10.204]],
  groundNapM: 0.683,
  parts: [
  {
    vertices: [
      [4.23,10.269,-0.55],
      [9.085,6.39,-0.55],
      [-4.232,-10.273,-0.55],
      [-9.089,-6.394,-0.55],
      [6.633,8.349,-0.55],
      [-6.65,-8.342,-0.55],
      [6.633,8.349,11.858],
      [4.23,10.269,7.904],
      [9.085,6.39,7.857],
      [-9.089,-6.394,7.777],
      [-6.65,-8.342,11.788],
      [-4.232,-10.273,7.844],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,11],
      [11,2,1],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.088,-6.389],[-4.232,-10.269]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.53,0.72],[5.61,7.83,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.47,
    sill: true,
    ledge: 5.05,
    top: {"center":3.11,"width":5.14,"peak":13.86,"eave":8.32,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-297-amsterdam",
  name: "Lijnbaansgracht 297",
  description: "De gevel aan de waterzijde is circa 6,22 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00568/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
