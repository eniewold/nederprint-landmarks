// Looiersgracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173846",
  origin: [120597.67,486860.34],
  groundHeight: 43.962,
  groundSamplePoints: [[-2.055,3.972],[-0.787,4.614],[-3.323,3.33],[-2.529,4.909]],
  groundNapM: 0.972,
  parts: [
  {
    vertices: [
      [3.967,-1.449,-0.55],
      [-1.056,-4.107,-0.55],
      [-3.981,1.469,-0.55],
      [1.09,4.035,-0.55],
      [2.487,1.372,-0.55],
      [-2.564,-1.234,-0.55],
      [-2.564,-1.234,16.025],
      [-1.056,-4.107,10.973],
      [-3.981,1.469,11.114],
      [1.09,4.035,11.185],
      [2.487,1.372,16.027],
      [3.967,-1.449,11.07],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [7,1,0],
      [0,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [7,10,6],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.09,4.051],[-3.981,1.484]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.33,0.72],[5.41,7.89,0.58],[8.79,11.28,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.92,
    sill: true,
    ledge: 4.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "looiersgracht-1-amsterdam",
  name: "Looiersgracht 1",
  description: "De gevel aan de waterzijde is circa 5,68 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
