// Jacob Catskade 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158424",
  origin: [120280.07,488333.05],
  groundHeight: 43.588,
  groundSamplePoints: [[3.211,-8.039],[2.156,-8.444],[4.266,-7.634],[3.587,-9.019]],
  groundNapM: 0.598,
  parts: [
  {
    vertices: [
      [0.617,-7.587,-0.55],
      [-5.114,7.34,-0.55],
      [-3.041,8.137,-0.55],
      [-1.959,5.318,-0.55],
      [0.188,6.141,-0.55],
      [4.837,-5.967,-0.55],
      [-4.198,4.954,-0.55],
      [-1.71,5.413,-0.55],
      [-1.959,5.318,14.013],
      [-3.041,8.137,14.027],
      [-5.114,7.34,13.898],
      [-4.198,4.954,13.887],
      [0.617,-7.587,16.888],
      [4.837,-5.967,16.753],
      [0.188,6.141,16.194],
      [-1.71,5.413,14.028],
      [-1.71,5.413,16.255],
      [-1.664,5.347,14.029],
      [-1.664,5.347,16.257],
      [-4.198,4.954,16.309],
    ],
    faces: [
      [2,6,1],
      [6,2,3],
      [7,4,5],
      [3,0,6],
      [3,7,5],
      [0,3,5],
      [2,9,8],
      [8,3,2],
      [1,10,2],
      [9,2,10],
      [11,1,6],
      [1,11,10],
      [13,0,5],
      [0,13,12],
      [15,16,14],
      [4,7,15],
      [15,14,4],
      [16,15,17],
      [17,18,16],
      [3,8,7],
      [15,7,8],
      [4,14,5],
      [13,5,14],
      [11,19,17],
      [18,17,19],
      [11,6,0],
      [11,12,19],
      [12,11,0],
      [9,10,11],
      [17,15,8],
      [8,9,11],
      [11,17,8],
      [14,16,18],
      [12,13,18],
      [18,19,12],
      [14,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.617,-7.588],[4.837,-5.969]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.85,0.72],[5.73,8.61,0.58],[9.15,12.03,0.58],[12.93,15.81,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.73,
    sill: true,
    ledge: 5.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-38-amsterdam",
  name: "Jacob Catskade 38",
  description: "De gevel aan de waterzijde is circa 4,52 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02086/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
