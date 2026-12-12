// Brouwersgracht 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176029",
  origin: [121090.8,488104.81],
  groundHeight: 43.465,
  groundSamplePoints: [[4.264,4.688],[3.214,5.615],[5.315,3.76],[4.959,5.475]],
  groundNapM: 0.475,
  parts: [
  {
    vertices: [
      [1.27,5.542,-0.55],
      [5.472,1.834,-0.55],
      [-1.207,-5.469,-0.55],
      [-5.519,-1.883,-0.55],
      [2.199,4.721,-0.55],
      [3.213,3.826,-0.55],
      [-3.561,-3.511,-0.55],
      [-2.631,1.275,-0.55],
      [-2.631,1.275,8.142],
      [-5.519,-1.883,8.185],
      [1.27,5.542,10.395],
      [-2.631,1.275,10.271],
      [-1.207,-5.469,7.691],
      [5.472,1.834,7.758],
      [3.213,3.826,12.87],
      [-3.561,-3.511,12.883],
      [2.199,4.721,10.373],
      [-1.877,0.412,10.247],
    ],
    faces: [
      [7,1,2],
      [6,3,7],
      [7,0,4],
      [1,7,5],
      [2,6,7],
      [5,7,4],
      [8,7,3],
      [3,9,8],
      [8,0,7],
      [8,11,10],
      [0,8,10],
      [1,13,12],
      [12,2,1],
      [5,14,13],
      [13,1,5],
      [9,3,6],
      [6,15,9],
      [12,6,2],
      [6,12,15],
      [4,16,5],
      [14,5,16],
      [11,8,17],
      [0,10,16],
      [16,4,0],
      [17,14,16],
      [17,8,9],
      [14,17,15],
      [17,9,15],
      [11,17,16],
      [16,10,11],
      [12,13,15],
      [14,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.472,1.821],[1.27,5.53]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.24,0.58],[7.14,8.9,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.54,
    sill: true,
    ledge: 3.92,
    top: {"center":2.8,"width":4.52,"peak":13.33,"eave":9.39,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-71-amsterdam",
  name: "Brouwersgracht 71",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01808/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
