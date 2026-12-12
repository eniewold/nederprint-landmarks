// Reguliersgracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178770",
  origin: [121554.54,486407.41],
  groundHeight: 44.643,
  groundSamplePoints: [[-4.272,-0.158],[-4.222,-0.806],[-4.323,0.491],[-5.319,-0.239]],
  groundNapM: 1.653,
  parts: [
  {
    vertices: [
      [3.345,-1.19,-0.55],
      [-2.825,-1.346,-0.55],
      [-3.026,1.25,-0.55],
      [2.491,1.388,-0.55],
      [-1.451,1.289,-0.55],
      [0.822,1.347,-0.55],
      [1.376,-1.239,-0.55],
      [-1.268,-1.305,-0.55],
      [3.345,-1.19,13.467],
      [2.491,1.388,13.485],
      [1.376,-1.239,13.644],
      [-3.026,1.25,11.5],
      [-2.825,-1.346,11.701],
      [-1.451,1.289,14.19],
      [-1.268,-1.305,14.36],
      [0.822,1.347,14.261],
      [0.822,1.347,13.634],
      [1.376,-1.239,14.442],
    ],
    faces: [
      [1,2,4],
      [6,5,3],
      [3,0,6],
      [7,1,4],
      [7,5,6],
      [5,7,4],
      [3,9,8],
      [8,0,3],
      [8,6,0],
      [6,8,10],
      [11,2,1],
      [1,12,11],
      [2,11,4],
      [13,4,11],
      [12,1,7],
      [7,14,12],
      [4,13,16],
      [16,5,4],
      [15,16,13],
      [5,16,9],
      [9,3,5],
      [16,15,10],
      [17,10,15],
      [10,7,6],
      [10,17,14],
      [7,10,14],
      [12,13,11],
      [13,12,14],
      [8,9,10],
      [16,10,9],
      [15,13,14],
      [14,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.027,1.244],[-2.826,-1.351]],
    margin: 0.21,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.34,0.72],[4.42,6.28,0.58],[7.18,9.03,0.58],[9.93,11.78,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-1-amsterdam",
  name: "Reguliersgracht 1",
  description: "De gevel aan de waterzijde is circa 2,6 m breed. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02061/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
