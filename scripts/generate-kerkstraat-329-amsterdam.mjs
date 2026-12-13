// Kerkstraat 329 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178572",
  origin: [121586.99,486193.16],
  groundHeight: 44.268,
  groundSamplePoints: [[2.341,-7.007],[1.426,-7.255],[3.257,-6.76],[2.068,-5.994]],
  groundNapM: 1.278,
  parts: [
  {
    vertices: [
      [-0.116,-5.173,-0.55],
      [-3.621,4.95,-0.55],
      [-1.567,5.543,-0.55],
      [-0.983,3.683,-0.55],
      [0.656,4.165,-0.55],
      [3.545,-4.184,-0.55],
      [1.898,-4.629,-0.55],
      [-3.024,3.227,-0.55],
      [-0.707,3.764,-0.55],
      [0.656,4.165,8.392],
      [-0.707,3.764,10.976],
      [-0.116,-5.173,7.422],
      [1.898,-4.629,11.01],
      [-1.567,5.543,6.598],
      [-3.621,4.95,6.598],
      [-3.024,3.227,6.657],
      [-0.983,3.683,6.661],
      [-0.983,3.683,10.48],
      [3.545,-4.184,7.907],
      [-3.024,3.227,6.892],
    ],
    faces: [
      [3,0,7],
      [7,1,2],
      [6,4,5],
      [0,3,6],
      [7,2,3],
      [4,6,8],
      [8,6,3],
      [8,10,9],
      [9,4,8],
      [11,0,6],
      [6,12,11],
      [1,14,13],
      [13,2,1],
      [14,1,7],
      [7,15,14],
      [16,17,10],
      [8,3,16],
      [16,10,8],
      [4,9,18],
      [18,5,4],
      [18,6,5],
      [6,18,12],
      [15,19,16],
      [17,16,19],
      [2,13,3],
      [16,3,13],
      [15,7,0],
      [15,11,19],
      [11,15,0],
      [9,10,18],
      [12,18,10],
      [14,15,13],
      [16,13,15],
      [19,11,12],
      [12,10,17],
      [17,19,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.115,-5.185],[3.546,-4.196]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.0,0.72],[4.19,5.81,0.65],[6.82,8.43,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.79,
    sill: false,
    ledge: 3.24,
    top: {"center":1.9,"width":2.71,"peak":11.51,"eave":8.64,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-329-amsterdam",
  name: "Kerkstraat 329 (Amsterdam)",
  description: "Kerkstraat 329 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02274/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
