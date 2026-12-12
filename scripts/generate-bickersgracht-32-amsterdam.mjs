// Bickersgracht 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176034",
  origin: [121070.65,488666.85],
  groundHeight: 44.624,
  groundSamplePoints: [[-5.841,0.45],[-5.697,1.862],[-5.984,-0.963],[-6.885,0.556]],
  groundNapM: 1.634,
  parts: [
  {
    vertices: [
      [-4.359,0.363,-0.55],
      [-4.442,0.855,-0.55],
      [-4.211,3.142,-0.55],
      [4.7,2.449,-0.55],
      [4.368,-3.118,-0.55],
      [1.39,-2.839,-0.55],
      [-4.784,-2.51,-0.55],
      [-4.492,0.373,-0.55],
      [4.535,-0.312,-0.55],
      [-4.211,3.142,7.068],
      [-4.442,0.855,10.17],
      [-4.492,0.373,10.824],
      [-4.784,-2.51,6.968],
      [4.7,2.449,7.167],
      [1.39,-2.839,7.207],
      [4.368,-3.118,7.162],
      [-4.359,0.363,10.825],
      [4.535,-0.312,10.902],
    ],
    faces: [
      [8,4,5],
      [0,6,7],
      [5,2,3],
      [5,3,8],
      [6,0,5],
      [2,5,1],
      [1,5,0],
      [9,2,1],
      [1,10,9],
      [12,7,6],
      [7,12,11],
      [2,9,3],
      [13,3,9],
      [15,5,4],
      [5,15,14],
      [12,6,5],
      [5,14,12],
      [7,11,0],
      [16,0,11],
      [10,1,0],
      [0,16,10],
      [8,17,15],
      [15,4,8],
      [3,13,8],
      [17,8,13],
      [16,11,12],
      [14,15,17],
      [14,16,12],
      [16,14,17],
      [9,10,17],
      [17,13,9],
      [16,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.211,3.139],[-4.784,-2.512]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.6,0.72],[4.79,7.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.75,
    sill: false,
    ledge: 4.12,
    top: {"center":2.84,"width":4.6,"peak":11.27,"eave":7.6,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-32-amsterdam",
  name: "Bickersgracht 32",
  description: "De gevel aan de waterzijde is circa 5,68 m breed met halsgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/27/TMX7316010203-002633/pano_0005_000021/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
