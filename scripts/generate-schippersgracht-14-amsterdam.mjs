// Schippersgracht 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181568",
  origin: [122596.5,487074.23],
  groundHeight: 45.398,
  groundSamplePoints: [[3.923,-3.656],[4.711,-2.878],[3.136,-4.434],[4.661,-4.403]],
  groundNapM: 2.408,
  parts: [
  {
    vertices: [
      [1.401,-4.241,-0.55],
      [-4.487,1.074,-0.55],
      [-2.972,2.705,-0.55],
      [-2.874,2.616,-0.55],
      [-1.486,4.305,-0.55],
      [4.551,-1.13,-0.55],
      [-1.747,4.024,-0.55],
      [2.982,-2.679,-0.55],
      [-4.487,1.074,6.153],
      [1.401,-4.241,6.149],
      [4.551,-1.13,6.191],
      [-1.486,4.305,6.236],
      [-2.972,2.705,9.937],
      [-2.874,2.616,9.937],
      [2.982,-2.679,9.921],
      [-1.747,4.024,6.887],
    ],
    faces: [
      [6,4,5],
      [3,0,1],
      [1,2,3],
      [7,6,5],
      [0,3,7],
      [6,7,3],
      [9,1,0],
      [1,9,8],
      [4,11,10],
      [10,5,4],
      [8,2,1],
      [2,8,12],
      [2,12,13],
      [13,3,2],
      [9,0,7],
      [7,14,9],
      [15,6,3],
      [3,13,15],
      [10,7,5],
      [7,10,14],
      [11,4,6],
      [6,15,11],
      [8,13,12],
      [13,8,9],
      [13,9,14],
      [14,10,11],
      [15,13,14],
      [14,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.4,-4.251],[4.549,-1.14]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.75,0.72],[4.83,6.39,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 7.03,
    sill: true,
    ledge: 4.27,
    top: {"center":2.21,"width":3.35,"peak":9.89,"eave":6.88,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersgracht-14-amsterdam",
  name: "Schippersgracht 14",
  description: "De gevel aan de waterzijde is circa 4,43 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01569/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
