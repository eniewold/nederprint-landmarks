// Burgemeester Van de Pollstraat 603 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012116817",
  origin: [117270.53,487751.85],
  groundHeight: 43.46,
  groundSamplePoints: [[0.94,3.545],[2.943,3.014],[1.208,4.56],[3.211,4.029]],
  groundNapM: 0.47,
  courts: 0,
  parts: [
  {
    vertices: [
      [4.601,1.189,-0.55],
      [3.415,-3.291,-0.55],
      [-4.599,-1.172,-0.55],
      [-3.412,3.31,-0.55],
      [0.579,2.254,-0.55],
      [-0.607,-2.228,-0.55],
      [4.601,1.189,5.601],
      [0.579,2.254,7.895],
      [-0.607,-2.228,7.875],
      [3.415,-3.291,5.581],
      [-4.599,-1.172,5.635],
      [-3.412,3.31,5.656],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [4,7,6],
      [6,0,4],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [3,11,4],
      [7,4,11],
      [10,3,2],
      [3,10,11],
      [0,6,9],
      [9,1,0],
      [8,7,11],
      [11,10,8],
      [7,8,9],
      [9,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.601,1.189],[-3.412,3.31]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.44,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-de-pollstraat-603-amsterdam",
  name: "Burgemeester Van de Pollstraat 603",
  description: "De gevel aan de waterzijde is circa 8,29 m breed. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00908/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
