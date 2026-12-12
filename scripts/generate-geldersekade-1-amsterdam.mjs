// Geldersekade 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182599",
  origin: [122007.96,487675.26],
  groundHeight: 45.105,
  groundSamplePoints: [[-7.122,2.482],[-7.492,1.362],[-6.752,3.602],[-8.119,2.812]],
  groundNapM: 2.115,
  parts: [
  {
    vertices: [
      [-5.1,4.302,-0.55],
      [-3.539,4.899,-0.55],
      [6.788,0.041,-0.55],
      [4.779,-5.114,-0.55],
      [-6.511,-0.448,-0.55],
      [-6.511,-0.357,-0.55],
      [-6.471,-0.228,-0.55],
      [-6.58,-0.178,-0.55],
      [5.824,-2.433,-0.55],
      [-5.534,2.991,-0.55],
      [-3.539,4.899,11.798],
      [-5.1,4.302,13.521],
      [-5.534,2.991,15.489],
      [6.788,0.041,11.876],
      [-6.58,-0.178,10.819],
      [-6.471,-0.228,10.824],
      [-6.511,-0.357,10.635],
      [-6.511,-0.448,10.52],
      [4.779,-5.114,11.632],
      [5.824,-2.433,15.681],
    ],
    faces: [
      [8,1,2],
      [4,8,3],
      [6,4,5],
      [6,7,9],
      [1,9,0],
      [4,6,8],
      [1,6,9],
      [1,8,6],
      [0,11,10],
      [10,1,0],
      [11,0,9],
      [9,12,11],
      [1,10,2],
      [13,2,10],
      [14,7,6],
      [6,15,14],
      [16,6,5],
      [6,16,15],
      [17,5,4],
      [5,17,16],
      [8,19,18],
      [18,3,8],
      [17,4,3],
      [3,18,17],
      [2,13,8],
      [19,8,13],
      [14,9,7],
      [9,14,12],
      [15,12,14],
      [15,16,17],
      [12,18,19],
      [18,12,15],
      [18,15,17],
      [10,11,12],
      [19,13,10],
      [10,12,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.1,4.299],[-6.58,-0.181]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.57,0.72],[4.65,6.46,0.58],[7.36,9.17,0.58],[10.07,11.88,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.24,
    sill: true,
    ledge: 3.81,
    top: {"center":2.36,"width":3.64,"peak":15.44,"eave":12.09,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-1-amsterdam",
  name: "Geldersekade 1",
  description: "De gevel aan de waterzijde is circa 4,72 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03727/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
