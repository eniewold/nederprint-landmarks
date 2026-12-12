// Fritz Dietrich Kahlenbergstraat 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012064160",
  origin: [129319.61,484669.17],
  groundHeight: 46.326,
  groundSamplePoints: [[-4.579,5.834],[-5.368,6.527]],
  groundNapM: 3.336,
  parts: [
  {
    vertices: [
      [-5.568,2.372,-0.55],
      [-3.192,5.084,-0.55],
      [-3.332,5.209,-0.55],
      [-2.66,5.976,-0.55],
      [5.756,-1.391,-0.55],
      [2.232,-5.598,-0.55],
      [-6.275,1.854,-0.55],
      [-5.707,2.497,-0.55],
      [-0.784,-2.956,-0.55],
      [3.004,1.018,-0.55],
      [-0.784,-2.956,8.4],
      [-0.784,-2.956,2.543],
      [3.004,1.018,2.576],
      [3.004,1.018,8.477],
      [-3.332,5.209,8.565],
      [-3.192,5.084,8.563],
      [-2.66,5.976,8.58],
      [-5.568,2.372,8.51],
      [-5.707,2.497,8.513],
      [-6.275,1.854,8.5],
      [5.756,-1.391,2.547],
      [2.232,-5.598,2.512],
    ],
    faces: [
      [9,5,8],
      [0,6,7],
      [1,2,3],
      [5,9,4],
      [6,0,8],
      [9,1,3],
      [1,8,0],
      [9,8,1],
      [12,13,10],
      [10,11,12],
      [15,2,1],
      [2,15,14],
      [14,3,2],
      [3,14,16],
      [3,16,12],
      [12,9,3],
      [13,12,16],
      [17,1,0],
      [1,17,15],
      [7,18,17],
      [17,0,7],
      [19,7,6],
      [7,19,18],
      [11,6,8],
      [11,10,19],
      [6,11,19],
      [9,12,20],
      [20,4,9],
      [21,8,5],
      [8,21,11],
      [4,20,21],
      [21,5,4],
      [17,18,19],
      [16,14,15],
      [10,13,15],
      [17,19,10],
      [16,15,13],
      [15,17,10],
      [12,11,21],
      [21,20,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.182,-1.766],[-2.66,5.974]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "fritz-dietrich-kahlenbergstraat-106-amsterdam",
  name: "Fritz Dietrich Kahlenbergstraat 106",
  description: "De gevel aan de waterzijde is circa 11,75 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02814/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
