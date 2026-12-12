// Langebrugsteeg 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175265",
  origin: [121341.16,486931.46],
  groundHeight: 42.755,
  groundSamplePoints: [[0.156,-7.259],[1.25,-7.106]],
  groundNapM: -0.235,
  parts: [
  {
    vertices: [
      [-2.222,-6.24,-0.55],
      [-2.311,-5.016,-0.55],
      [-2.468,5.109,-0.55],
      [2.526,6.236,-0.55],
      [2.153,-5.626,-0.55],
      [-0.039,-5.934,-0.55],
      [0.127,5.695,-0.55],
      [-2.311,-5.016,8.527],
      [-2.222,-6.24,8.63],
      [-0.039,-5.934,11.41],
      [0.127,5.695,11.728],
      [-2.468,5.109,8.42],
      [2.526,6.236,8.772],
      [2.153,-5.626,8.7],
    ],
    faces: [
      [1,5,0],
      [6,1,2],
      [4,6,3],
      [1,4,5],
      [4,1,6],
      [7,1,0],
      [0,8,7],
      [8,0,5],
      [5,9,8],
      [2,11,6],
      [10,6,11],
      [6,10,12],
      [12,3,6],
      [11,2,1],
      [1,7,11],
      [3,12,13],
      [13,4,3],
      [13,5,4],
      [5,13,9],
      [7,10,11],
      [9,7,8],
      [10,7,9],
      [13,12,10],
      [10,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.219,-6.23],[2.156,-5.615]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.15,0.58],[7.05,8.77,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.41,
    sill: true,
    ledge: 3.87,
    top: {"center":2.21,"width":3.34,"peak":11.8,"eave":9.26,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "langebrugsteeg-4-amsterdam",
  name: "Langebrugsteeg 4",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0001_000261/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
