// Keizersgracht 759 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171508",
  origin: [121852.11,486404.0],
  groundHeight: 43.737,
  groundSamplePoints: [[2.017,-6.698],[1.013,-6.985],[2.306,-7.707],[3.31,-7.42]],
  groundNapM: 0.747,
  parts: [
  {
    vertices: [
      [-3.65,4.725,-0.55],
      [0.363,6.025,-0.55],
      [3.652,-4.836,-0.55],
      [-0.361,-5.987,-0.55],
      [-1.421,5.448,-0.55],
      [1.878,-5.345,-0.55],
      [0.363,6.025,12.531],
      [-1.421,5.448,15.585],
      [3.652,-4.836,12.546],
      [-0.361,-5.987,11.663],
      [1.878,-5.345,15.554],
      [-3.65,4.725,11.673],
    ],
    faces: [
      [4,1,2],
      [4,5,3],
      [3,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [9,3,5],
      [5,10,9],
      [9,0,3],
      [0,9,11],
      [0,11,4],
      [7,4,11],
      [8,5,2],
      [5,8,10],
      [10,11,9],
      [11,10,7],
      [6,7,8],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.362,-5.975],[3.652,-4.825]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.58,0.72],[4.66,6.68,0.58],[7.58,9.6,0.58],[10.5,12.52,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.16,
    sill: true,
    ledge: 4.1,
    top: {"center":2.09,"width":3.1,"peak":18.89,"eave":13.01,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-759-amsterdam",
  name: "Keizersgracht 759",
  description: "De gevel aan de waterzijde is circa 4,18 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00975/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
