// Tweede Goudsbloemdwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172477",
  origin: [120743.49,488235.81],
  groundHeight: 43.492,
  groundSamplePoints: [[6.07,1.431],[5.834,2.439],[6.306,0.422],[7.092,1.67]],
  groundNapM: 0.502,
  parts: [
  {
    vertices: [
      [5.228,-0.882,-0.55],
      [-4.24,-3.124,-0.55],
      [-5.241,0.915,-0.55],
      [4.283,3.15,-0.55],
      [4.712,1.323,-0.55],
      [-4.757,-1.042,-0.55],
      [4.283,3.15,7.424],
      [-5.241,0.915,7.172],
      [4.712,1.323,11.357],
      [-4.757,-1.042,11.395],
      [-4.24,-3.124,6.914],
      [5.228,-0.882,6.627],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [10,5,1],
      [5,10,9],
      [7,2,5],
      [5,9,7],
      [11,1,0],
      [1,11,10],
      [4,8,11],
      [11,0,4],
      [6,7,9],
      [9,8,6],
      [10,8,9],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.242,0.903],[-4.241,-3.136]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.53,0.72],[3.72,5.16,0.65],[6.17,7.6,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.24,
    sill: false,
    ledge: 3.05,
    top: {"center":2.08,"width":3.08,"peak":12.46,"eave":8.09,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.228,-0.894],[4.283,3.139]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.61,0.72],[3.8,5.31,0.65],[6.32,7.83,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-goudsbloemdwarsstraat-5-amsterdam",
  name: "Tweede Goudsbloemdwarsstraat 5 (Amsterdam)",
  description: "Tweede Goudsbloemdwarsstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01211/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
