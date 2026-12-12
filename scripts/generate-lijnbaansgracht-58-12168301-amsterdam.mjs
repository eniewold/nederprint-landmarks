// Lijnbaansgracht 58 · pand 168301 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168301",
  origin: [120448.93,487930.88],
  groundHeight: 43.306,
  groundSamplePoints: [[-7.543,3.009],[-7.022,4.314],[-8.063,1.704],[-8.518,3.398]],
  groundNapM: 0.316,
  parts: [
  {
    vertices: [
      [-5.249,5.12,-0.55],
      [7.337,0.101,-0.55],
      [5.256,-5.119,-0.55],
      [-7.33,-0.1,-0.55],
      [-6.165,2.823,-0.55],
      [-5.78,3.788,-0.55],
      [-4.386,4.775,-0.55],
      [6.395,-2.262,-0.55],
      [6.395,-2.262,16.308],
      [7.337,0.101,14.876],
      [-4.386,4.775,13.462],
      [-4.386,4.775,14.834],
      [-5.249,5.12,13.461],
      [-5.78,3.788,15.638],
      [-5.78,3.788,13.484],
      [-6.165,2.823,16.223],
      [-4.963,3.427,13.486],
      [-4.963,3.427,15.659],
      [-7.33,-0.1,14.486],
      [5.256,-5.119,14.61],
    ],
    faces: [
      [6,5,0],
      [6,1,7],
      [7,2,3],
      [5,6,4],
      [4,7,3],
      [7,4,6],
      [1,9,7],
      [8,7,9],
      [10,11,9],
      [1,6,10],
      [10,9,1],
      [0,12,6],
      [10,6,12],
      [14,5,4],
      [14,15,13],
      [15,14,4],
      [12,0,5],
      [5,14,12],
      [11,10,16],
      [16,17,11],
      [14,13,16],
      [17,16,13],
      [18,3,2],
      [2,19,18],
      [7,8,19],
      [19,2,7],
      [18,4,3],
      [4,18,15],
      [10,12,14],
      [14,16,10],
      [18,19,8],
      [8,15,18],
      [17,13,15],
      [9,11,17],
      [15,8,17],
      [9,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.248,5.119],[-7.33,-0.101]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.67,0.72],[4.75,6.83,0.58],[7.73,9.82,0.58],[10.72,12.8,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.44,
    sill: true,
    ledge: 4.19,
    top: {"center":2.81,"width":4.54,"peak":16.1,"eave":13.29,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-58-12168301-amsterdam",
  name: "Lijnbaansgracht 58 · pand 168301",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
