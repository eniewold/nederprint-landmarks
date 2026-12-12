// Bickersgracht 207 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176193",
  origin: [121065.66,488772.73],
  groundHeight: 44.035,
  groundSamplePoints: [[-4.012,0.299],[-4.095,-0.667],[-3.928,1.265],[-5.058,0.39]],
  groundNapM: 1.045,
  parts: [
  {
    vertices: [
      [-2.834,-1.747,-0.55],
      [-2.499,2.117,-0.55],
      [2.838,1.749,-0.55],
      [2.505,-2.124,-0.55],
      [-2.648,0.402,-0.55],
      [2.683,-0.054,-0.55],
      [2.838,1.749,2.858],
      [-2.499,2.117,2.93],
      [-2.648,0.402,4.268],
      [-2.834,-1.747,2.599],
      [2.505,-2.124,2.656],
      [2.683,-0.054,4.264],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [1,7,6],
      [6,2,1],
      [7,1,4],
      [4,8,7],
      [9,0,3],
      [3,10,9],
      [2,6,5],
      [11,5,6],
      [5,11,10],
      [10,3,5],
      [9,4,0],
      [4,9,8],
      [7,8,11],
      [11,6,7],
      [10,11,8],
      [8,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.834,-1.749],[2.505,-2.126]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.34,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-207-amsterdam",
  name: "Bickersgracht 207",
  description: "De gevel aan de waterzijde is circa 5,35 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00629/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
