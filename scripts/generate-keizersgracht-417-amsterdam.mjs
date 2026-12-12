// Keizersgracht 417 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172272",
  origin: [120799.77,486710.91],
  groundHeight: 44.433,
  groundSamplePoints: [[-6.587,-3.684],[-5.959,-4.734],[-7.214,-2.634],[-7.488,-4.223]],
  groundNapM: 1.443,
  parts: [
  {
    vertices: [
      [4.169,2.996,-0.55],
      [5.634,3.826,-0.55],
      [7.106,1.238,-0.55],
      [-4.172,-5.107,-0.55],
      [-6.349,-0.716,-0.55],
      [3.082,4.69,-0.55],
      [5.832,3.48,-0.55],
      [4.937,0.018,-0.55],
      [-5.4,-3.004,-0.55],
      [7.106,1.238,11.183],
      [5.832,3.48,11.071],
      [3.868,2.346,16.586],
      [3.868,2.346,11.078],
      [5.832,3.48,16.574],
      [5.634,3.826,15.847],
      [4.169,2.996,15.831],
      [4.937,0.018,11.19],
      [3.082,4.69,12.169],
      [-6.349,-0.716,12.167],
      [-5.4,-3.004,16.644],
      [-4.172,-5.107,12.051],
      [4.937,0.018,11.777],
    ],
    faces: [
      [0,1,6],
      [0,2,7],
      [7,3,8],
      [0,4,5],
      [2,0,6],
      [0,8,4],
      [8,0,7],
      [6,10,2],
      [9,2,10],
      [13,12,10],
      [12,13,11],
      [0,15,1],
      [14,1,15],
      [1,14,10],
      [10,6,1],
      [13,10,14],
      [9,7,2],
      [7,9,16],
      [5,17,0],
      [15,0,17],
      [4,18,5],
      [17,5,18],
      [20,8,3],
      [8,20,19],
      [16,3,7],
      [16,21,20],
      [3,16,20],
      [18,4,8],
      [8,19,18],
      [12,11,21],
      [21,16,12],
      [11,19,20],
      [20,21,11],
      [9,10,12],
      [12,16,9],
      [17,18,19],
      [13,14,15],
      [17,19,11],
      [11,13,15],
      [15,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.683,-0.892],[-4.173,-5.092]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.54,0.72],[4.62,6.61,0.58],[7.51,9.5,0.58],[10.4,12.39,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 13.03,
    sill: false,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-417-amsterdam",
  name: "Keizersgracht 417",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00838/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
