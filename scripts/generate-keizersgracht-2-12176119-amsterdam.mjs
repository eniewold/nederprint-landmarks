// Keizersgracht 2 · pand 176119 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176119",
  origin: [121106.16,488091.43],
  groundHeight: 44.279,
  groundSamplePoints: [[3.665,-2.297],[4.804,-0.361],[2.526,-4.232],[4.57,-2.829]],
  groundNapM: 1.289,
  parts: [
  {
    vertices: [
      [0.224,-5.489,-0.55],
      [-5.243,-2.416,-0.55],
      [0.69,5.861,-0.55],
      [4.78,2.253,-0.55],
      [2.092,4.624,-0.55],
      [3.072,3.759,-0.55],
      [-2.658,-3.87,-0.55],
      [1.833,3.009,12.664],
      [1.833,3.009,11.789],
      [1.588,3.958,11.821],
      [0.69,5.861,9.741],
      [-5.243,-2.416,9.396],
      [0.224,-5.489,8.777],
      [4.78,2.253,9.142],
      [3.072,3.759,11.879],
      [2.092,4.624,11.873],
      [-2.658,-3.87,12.796],
      [2.632,2.981,11.824],
    ],
    faces: [
      [1,2,4],
      [6,3,0],
      [4,6,1],
      [6,4,5],
      [3,6,5],
      [8,9,7],
      [11,2,1],
      [2,11,10],
      [3,13,12],
      [12,0,3],
      [5,14,13],
      [13,3,5],
      [2,10,4],
      [15,4,10],
      [4,15,5],
      [14,5,15],
      [11,1,6],
      [6,16,11],
      [12,6,0],
      [6,12,16],
      [7,17,8],
      [12,13,16],
      [7,16,17],
      [14,17,13],
      [17,16,13],
      [10,11,9],
      [9,15,10],
      [16,7,11],
      [9,11,7],
      [9,8,17],
      [14,15,9],
      [9,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.224,-5.483],[4.779,2.259]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.36,0.72],[4.44,6.18,0.58],[7.08,8.81,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.45,
    sill: true,
    ledge: 3.88,
  },
  {
    line: [[4.779,2.259],[0.69,5.868]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.7,0.58],[4.78,6.74,0.58],[7.64,9.61,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-2-12176119-amsterdam",
  name: "Keizersgracht 2 · pand 176119",
  description: "De gevel aan de waterzijde is circa 8,98 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01781/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
