// John Fernhouthof 36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246399",
  origin: [128462.74,485646.54],
  groundHeight: 43.825,
  groundSamplePoints: [[-4.254,-4.844],[-5.325,-3.904],[-3.183,-5.785],[-4.947,-5.633]],
  groundNapM: 0.835,
  parts: [
  {
    vertices: [
      [-1.222,-5.715,-0.55],
      [-5.503,-1.953,-0.55],
      [1.226,5.712,-0.55],
      [5.51,1.949,-0.55],
      [0.88,-3.322,-0.55],
      [-2.78,1.149,-0.55],
      [-2.78,1.149,9.708],
      [-2.78,1.149,6.633],
      [0.819,-3.272,6.607],
      [0.819,-3.272,9.734],
      [1.226,5.712,9.664],
      [5.51,1.949,9.683],
      [0.88,-3.322,6.607],
      [0.88,-3.322,9.734],
      [-5.503,-1.953,6.634],
      [-1.222,-5.715,6.608],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [6,7,8],
      [8,9,6],
      [7,2,5],
      [7,6,10],
      [2,7,10],
      [2,10,3],
      [11,3,10],
      [9,8,12],
      [12,13,9],
      [3,11,12],
      [12,4,3],
      [13,12,11],
      [7,5,1],
      [1,14,7],
      [15,1,0],
      [1,15,14],
      [4,12,0],
      [15,0,12],
      [6,9,11],
      [11,10,6],
      [13,11,9],
      [7,14,8],
      [15,12,8],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.504,-1.949],[-1.222,-5.711]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,5.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.57,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-36-amsterdam",
  name: "John Fernhouthof 36",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000569/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
