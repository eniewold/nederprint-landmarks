// Entrepotdok 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169719",
  origin: [122834.06,486854.67],
  groundHeight: 43.717,
  groundSamplePoints: [[-3.348,-5.798],[-2.018,-6.566],[-4.677,-5.031],[-3.873,-6.708]],
  groundNapM: 0.727,
  parts: [
  {
    vertices: [
      [0.006,6.157,-0.55],
      [5.326,3.09,-0.55],
      [-0.017,-6.166,-0.55],
      [-5.333,-3.096,-0.55],
      [2.621,-1.596,-0.55],
      [-2.329,-4.831,-0.55],
      [-4.479,-3.589,-0.55],
      [-5.333,-3.096,11.431],
      [-4.479,-3.589,11.433],
      [0.006,6.157,11.721],
      [5.326,3.09,11.731],
      [-0.017,-6.166,11.152],
      [2.621,-1.596,10.878],
      [-2.329,-4.831,15.231],
      [0.374,-0.077,11.585],
      [0.374,-0.077,15.0],
      [2.236,-1.336,11.585],
      [2.621,-1.596,11.584],
      [-1.476,1.173,11.586],
    ],
    faces: [
      [4,2,5],
      [6,3,0],
      [0,1,4],
      [4,5,6],
      [6,0,4],
      [7,3,6],
      [6,8,7],
      [7,0,3],
      [0,7,9],
      [0,9,1],
      [10,1,9],
      [4,12,2],
      [11,2,12],
      [11,5,2],
      [5,11,13],
      [8,6,5],
      [5,13,8],
      [15,16,14],
      [12,17,16],
      [1,10,12],
      [12,4,1],
      [17,12,10],
      [14,18,15],
      [13,11,16],
      [16,15,13],
      [12,16,11],
      [15,8,13],
      [8,15,18],
      [9,7,18],
      [17,10,16],
      [14,16,10],
      [8,18,7],
      [9,14,10],
      [9,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.331,-3.094],[-0.014,-6.165]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.61,0.65],[6.62,8.31,0.65],[9.32,11.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.65,
    sill: false,
    ledge: 3.25,
    top: {"center":3.07,"width":5.06,"peak":16.1,"eave":11.5,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "entrepotdok-44-amsterdam",
  name: "Entrepotdok 44",
  description: "De gevel aan de waterzijde is circa 6,14 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01794/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
