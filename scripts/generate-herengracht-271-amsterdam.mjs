// Herengracht 271 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177170",
  origin: [120957.18,487173.02],
  groundHeight: 43.475,
  groundSamplePoints: [[-4.47,0.554],[-4.588,-0.322],[-4.351,1.431],[-5.51,0.695]],
  groundNapM: 0.485,
  parts: [
  {
    vertices: [
      [-2.894,2.142,-0.55],
      [3.349,1.403,-0.55],
      [2.934,-2.105,-0.55],
      [-3.368,-1.366,-0.55],
      [3.161,-0.183,-0.55],
      [-3.135,0.362,-0.55],
      [0.913,1.692,-0.55],
      [-3.135,0.362,10.243],
      [-3.368,-1.366,7.369],
      [3.161,-0.183,9.09],
      [3.349,1.403,9.237],
      [3.161,-0.183,10.304],
      [1.69,-0.056,8.987],
      [1.69,-0.056,10.29],
      [0.913,1.692,7.239],
      [-2.894,2.142,6.984],
      [0.913,1.692,9.072],
      [2.934,-2.105,7.113],
      [1.367,0.67,9.022],
    ],
    faces: [
      [6,3,5],
      [6,5,0],
      [4,6,1],
      [3,6,2],
      [2,6,4],
      [8,5,3],
      [5,8,7],
      [1,10,9],
      [9,4,1],
      [12,13,9],
      [11,9,13],
      [0,15,6],
      [14,6,15],
      [14,16,10],
      [1,6,14],
      [14,10,1],
      [17,3,2],
      [3,17,8],
      [12,18,13],
      [16,14,18],
      [15,0,5],
      [5,7,15],
      [9,11,17],
      [2,4,17],
      [9,17,4],
      [9,10,12],
      [18,12,10],
      [16,18,10],
      [18,14,15],
      [7,13,18],
      [18,15,7],
      [17,11,13],
      [13,7,8],
      [8,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.895,2.127],[-3.369,-1.38]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.37,0.72],[5.45,7.5,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.14,
    sill: true,
    ledge: 4.89,
    top: {"center":1.77,"width":2.46,"peak":10.53,"eave":7.99,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-271-amsterdam",
  name: "Herengracht 271",
  description: "De gevel aan de waterzijde is circa 3,54 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01496/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
