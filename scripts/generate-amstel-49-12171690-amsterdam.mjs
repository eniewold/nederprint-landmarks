// Amstel 49 · pand 171690 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171690",
  origin: [121947.05,486594.14],
  groundHeight: 44.74,
  groundSamplePoints: [[-3.913,-1.165],[-4.32,0.232],[-3.507,-2.563],[-4.921,-1.458]],
  groundNapM: 1.75,
  parts: [
  {
    vertices: [
      [-3.429,1.995,-0.55],
      [1.768,3.564,-0.55],
      [3.463,-1.981,-0.55],
      [-1.804,-3.594,-0.55],
      [0.696,-2.828,-0.55],
      [-0.855,2.772,-0.55],
      [0.682,3.236,-0.55],
      [1.994,-2.431,-0.55],
      [0.682,3.236,12.748],
      [-0.855,2.772,15.153],
      [1.768,3.564,12.023],
      [3.463,-1.981,12.148],
      [-3.429,1.995,11.168],
      [-1.804,-3.594,11.29],
      [1.994,-2.431,13.131],
      [0.696,-2.828,15.164],
    ],
    faces: [
      [4,3,0],
      [6,1,2],
      [5,7,4],
      [4,0,5],
      [7,6,2],
      [6,7,5],
      [5,9,8],
      [8,6,5],
      [6,8,10],
      [10,1,6],
      [1,10,2],
      [11,2,10],
      [12,0,3],
      [3,13,12],
      [11,7,2],
      [7,11,14],
      [0,12,5],
      [9,5,12],
      [14,4,7],
      [4,14,15],
      [13,3,4],
      [4,15,13],
      [10,8,11],
      [14,11,8],
      [8,9,14],
      [15,14,9],
      [12,15,9],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.43,2.007],[-1.804,-3.583]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.62,0.72],[5.14,7.63,0.58],[8.53,11.03,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.94,
    sill: true,
    ledge: 4.86,
    top: {"center":2.91,"width":4.74,"peak":14.38,"eave":11.79,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-49-12171690-amsterdam",
  name: "Amstel 49 · pand 171690",
  description: "De gevel aan de waterzijde is circa 5,82 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02440/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
