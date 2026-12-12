// Prinseneiland 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176896",
  origin: [121012.26,488806.58],
  groundHeight: 43.105,
  groundSamplePoints: [[9.499,-0.679],[9.376,-2.384],[9.621,1.026],[10.546,-0.754]],
  groundNapM: 0.115,
  parts: [
  {
    vertices: [
      [8.397,2.831,-0.55],
      [7.906,-3.989,-0.55],
      [-8.399,-2.819,-0.55],
      [-7.91,4.002,-0.55],
      [-8.163,0.474,-0.55],
      [8.132,-0.87,-0.55],
      [-7.91,4.002,6.695],
      [-8.163,0.474,9.514],
      [8.397,2.831,6.16],
      [-8.399,-2.819,6.157],
      [7.906,-3.989,5.935],
      [8.132,-0.87,9.117],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [6,3,4],
      [4,7,6],
      [3,6,8],
      [8,0,3],
      [9,4,2],
      [4,9,7],
      [10,2,1],
      [2,10,9],
      [5,11,10],
      [10,1,5],
      [0,8,5],
      [11,5,8],
      [10,11,7],
      [7,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.907,-3.992],[8.397,2.828]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,5.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.55,
    sill: false,
    ledge: 3.52,
    top: {"center":3.42,"width":5.76,"peak":9.1,"eave":6.4,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-6-amsterdam",
  name: "Prinseneiland 6",
  description: "De gevel aan de waterzijde is circa 6,84 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000192/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
