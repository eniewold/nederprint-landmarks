// Prinseneiland 8 · pand 176897 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176897",
  origin: [121012.78,488813.36],
  groundHeight: 43.446,
  groundSamplePoints: [[9.451,-0.706],[9.56,0.885],[9.343,-2.297],[10.499,-0.777]],
  groundNapM: 0.456,
  parts: [
  {
    vertices: [
      [-7.844,3.775,-0.55],
      [8.321,2.571,-0.55],
      [7.889,-3.794,-0.55],
      [-8.406,-2.514,-0.55],
      [-7.906,3.071,-0.55],
      [8.011,2.594,-0.55],
      [-8.126,0.604,-0.55],
      [8.086,-0.896,-0.55],
      [8.011,2.594,6.612],
      [-7.844,3.775,6.656],
      [8.321,2.571,9.041],
      [8.011,2.594,9.043],
      [-8.126,0.604,10.209],
      [-8.406,-2.514,9.043],
      [7.889,-3.794,9.129],
      [8.086,-0.896,10.21],
      [-7.906,3.071,9.375],
      [-7.906,3.071,6.678],
      [7.933,1.312,6.653],
      [7.933,1.312,9.475],
    ],
    faces: [
      [5,4,0],
      [5,1,7],
      [7,2,3],
      [4,5,6],
      [6,7,3],
      [7,6,5],
      [0,9,8],
      [8,5,0],
      [8,11,10],
      [1,5,8],
      [8,10,1],
      [13,6,3],
      [6,13,12],
      [13,3,2],
      [2,14,13],
      [7,15,14],
      [14,2,7],
      [17,4,6],
      [17,12,16],
      [12,17,6],
      [1,10,7],
      [15,7,10],
      [9,0,4],
      [4,17,9],
      [11,8,18],
      [18,19,11],
      [17,16,18],
      [19,18,16],
      [8,9,17],
      [17,18,8],
      [19,16,12],
      [10,11,19],
      [19,12,15],
      [15,10,19],
      [13,14,15],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.888,-3.797],[8.321,2.568]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.85,0.65],[6.86,8.64,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 9.28,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-8-12176897-amsterdam",
  name: "Prinseneiland 8 · pand 176897",
  description: "De gevel aan de waterzijde is circa 6,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000192/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
