// Prinseneiland 12 · pand 238905 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238905",
  origin: [121012.61,488861.88],
  groundHeight: 44.115,
  groundSamplePoints: [[-0.296,5.156],[2.296,5.312],[-2.887,5.0],[-0.359,6.204]],
  groundNapM: 1.125,
  parts: [
  {
    vertices: [
      [-4.985,-4.125,-0.55],
      [-4.997,-3.89,-0.55],
      [-4.757,-3.881,-0.55],
      [-5.139,-0.238,-0.55],
      [-5.194,-0.241,-0.55],
      [-5.398,3.499,-0.55],
      [4.969,4.124,-0.55],
      [5.414,-3.486,-0.55],
      [5.193,0.307,-0.55],
      [-5.398,3.499,6.163],
      [-5.194,-0.241,7.585],
      [-5.139,-0.238,7.585],
      [5.193,0.307,7.576],
      [4.969,4.124,6.124],
      [-4.985,-4.125,6.036],
      [5.414,-3.486,6.062],
      [-4.757,-3.881,6.128],
      [-4.997,-3.89,6.129],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [3,6,8],
      [2,7,0],
      [6,3,5],
      [7,2,8],
      [3,8,2],
      [9,5,4],
      [4,10,9],
      [10,4,3],
      [3,11,10],
      [6,13,8],
      [12,8,13],
      [5,9,13],
      [13,6,5],
      [14,0,7],
      [7,15,14],
      [16,3,2],
      [3,16,11],
      [1,17,16],
      [16,2,1],
      [8,12,15],
      [15,7,8],
      [14,1,0],
      [1,14,17],
      [11,12,13],
      [9,10,11],
      [11,13,9],
      [12,11,16],
      [14,15,16],
      [16,17,14],
      [12,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.969,4.121],[-5.398,3.496]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.29,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-12-12238905-amsterdam",
  name: "Prinseneiland 12 · pand 238905",
  description: "De gevel aan de waterzijde is circa 10,39 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000180/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
