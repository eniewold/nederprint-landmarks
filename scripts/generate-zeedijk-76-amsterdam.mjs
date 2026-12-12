// Zeedijk 76 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171641",
  origin: [121851.76,487516.09],
  groundHeight: 44.634,
  groundSamplePoints: [[-5.35,-0.949],[-1.711,4.923]],
  groundNapM: 1.644,
  parts: [
  {
    vertices: [
      [7.99,-2.026,-0.55],
      [6.138,-5.828,-0.55],
      [-8.3,2.252,-0.55],
      [-5.821,5.672,-0.55],
      [-7.062,3.961,-0.55],
      [7.073,-3.909,-0.55],
      [-5.821,5.672,12.399],
      [-7.062,3.961,15.554],
      [6.138,-5.828,12.12],
      [7.073,-3.909,15.467],
      [7.99,-2.026,12.326],
      [-8.3,2.252,12.265],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [6,3,4],
      [4,7,6],
      [5,9,8],
      [8,1,5],
      [3,6,10],
      [10,0,3],
      [8,2,1],
      [2,8,11],
      [11,4,2],
      [4,11,7],
      [0,10,5],
      [9,5,10],
      [7,11,8],
      [8,9,7],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.821,5.669],[-8.301,2.249]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.12,0.72],[4.31,6.4,0.65],[7.41,9.49,0.65],[10.5,12.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.23,
    sill: false,
    ledge: 3.64,
    top: {"center":2.11,"width":3.14,"peak":15.62,"eave":13.08,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-76-amsterdam",
  name: "Zeedijk 76",
  description: "De gevel aan de waterzijde is circa 4,22 m breed met tuitgevel. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01548/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
