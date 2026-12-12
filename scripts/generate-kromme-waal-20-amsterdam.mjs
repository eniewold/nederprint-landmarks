// Kromme Waal 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181770",
  origin: [121995.48,487540.77],
  groundHeight: 44.491,
  groundSamplePoints: [[7.288,-3.226],[6.867,-4.846],[7.709,-1.606],[8.304,-3.49]],
  groundNapM: 1.501,
  parts: [
  {
    vertices: [
      [-5.214,5.831,-0.55],
      [6.824,0.358,-0.55],
      [6.768,0.253,-0.55],
      [5.139,-6.123,-0.55],
      [-7.143,0.233,-0.55],
      [6.083,-2.429,-0.55],
      [-6.107,3.239,-0.55],
      [6.824,0.358,13.557],
      [-5.214,5.831,13.668],
      [6.768,0.253,13.737],
      [-6.107,3.239,17.803],
      [-7.143,0.233,13.123],
      [5.139,-6.123,12.321],
      [6.083,-2.429,17.864],
    ],
    faces: [
      [0,1,2],
      [4,5,3],
      [5,4,6],
      [6,0,2],
      [5,6,2],
      [0,8,7],
      [7,1,0],
      [1,7,2],
      [9,2,7],
      [11,6,4],
      [6,11,10],
      [8,0,6],
      [6,10,8],
      [12,4,3],
      [4,12,11],
      [5,13,12],
      [12,3,5],
      [2,9,5],
      [13,5,9],
      [12,10,11],
      [10,12,13],
      [7,8,9],
      [10,13,8],
      [9,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.139,-6.126],[6.824,0.354]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.8,0.72],[4.88,7.07,0.58],[7.97,10.15,0.58],[11.05,13.23,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.87,
    sill: true,
    ledge: 4.32,
    top: {"center":3.35,"width":5.62,"peak":19.72,"eave":13.72,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kromme-waal-20-amsterdam",
  name: "Kromme Waal 20",
  description: "De gevel aan de waterzijde is circa 6,7 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01930/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
