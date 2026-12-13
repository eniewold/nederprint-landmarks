// Reguliersdwarsstraat 39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175562",
  origin: [121188.18,486629.66],
  groundHeight: 43.778,
  groundSamplePoints: [[-1.478,-7.094],[-2.543,-6.844],[-0.413,-7.344],[-1.718,-8.116]],
  groundNapM: 0.788,
  parts: [
  {
    vertices: [
      [0.962,-6.274,-0.55],
      [-3.298,-5.274,-0.55],
      [-0.713,6.432,-0.55],
      [3.128,5.558,-0.55],
      [1.172,6.003,-0.55],
      [-1.158,-5.776,-0.55],
      [3.128,5.558,11.12],
      [1.172,6.003,14.384],
      [-3.298,-5.274,10.994],
      [-1.158,-5.776,14.565],
      [0.962,-6.274,11.024],
      [-0.713,6.432,11.244],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.3,-5.28],[0.96,-6.28]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.3,0.72],[5.38,7.83,0.58],[8.73,11.18,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.82,
    sill: true,
    ledge: 4.82,
    top: {"center":2.19,"width":3.3,"peak":14.54,"eave":11.67,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.127,5.554],[-0.715,6.426]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.37,0.72],[5.45,7.97,0.58],[8.87,11.4,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-39-amsterdam",
  name: "Reguliersdwarsstraat 39 (Amsterdam)",
  description: "Reguliersdwarsstraat 39 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000050/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
