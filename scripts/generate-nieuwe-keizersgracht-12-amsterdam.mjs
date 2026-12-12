// Nieuwe Keizersgracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181755",
  origin: [122046.03,486399.48],
  groundHeight: 43.782,
  groundSamplePoints: [[-2.111,6.427],[-1.024,6.77],[-2.428,7.428],[-3.515,7.084]],
  groundNapM: 0.792,
  parts: [
  {
    vertices: [
      [-3.878,4.44,-0.55],
      [0.47,5.816,-0.55],
      [3.937,-5.438,-0.55],
      [1.565,-6.158,-0.55],
      [0.901,-3.965,-0.55],
      [-1.142,-4.584,-0.55],
      [3.344,-3.513,-0.55],
      [-1.345,-3.916,-0.55],
      [0.47,5.816,11.798],
      [-3.878,4.44,11.844],
      [-1.345,-3.916,8.502],
      [-1.345,-3.916,11.691],
      [-1.142,-4.584,8.469],
      [3.937,-5.438,8.64],
      [3.344,-3.513,8.736],
      [1.565,-6.158,8.489],
      [0.901,-3.965,8.599],
      [3.344,-3.513,11.627],
    ],
    faces: [
      [4,1,6],
      [6,2,3],
      [4,5,7],
      [1,7,0],
      [6,3,4],
      [1,4,7],
      [0,9,8],
      [8,1,0],
      [10,0,7],
      [10,11,9],
      [0,10,9],
      [12,7,5],
      [7,12,10],
      [6,14,13],
      [13,2,6],
      [15,3,2],
      [2,13,15],
      [12,5,4],
      [4,16,12],
      [15,4,3],
      [4,15,16],
      [1,8,14],
      [14,6,1],
      [17,14,8],
      [11,10,14],
      [14,17,11],
      [15,13,14],
      [10,12,16],
      [16,15,14],
      [14,10,16],
      [8,9,11],
      [11,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.47,5.827],[-3.878,4.452]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.56,0.72],[5.64,8.07,0.58],[8.72,11.16,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.76,
    sill: true,
    ledge: 4.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-keizersgracht-12-amsterdam",
  name: "Nieuwe Keizersgracht 12",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02606/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
