// Boomstraat 74 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173568",
  origin: [120724.24,488034.28],
  groundHeight: 43.328,
  groundSamplePoints: [[-1.653,5.488],[-2.627,5.196],[-0.679,5.781],[-1.956,6.494]],
  groundNapM: 0.338,
  parts: [
  {
    vertices: [
      [-3.211,3.622,-0.55],
      [0.683,4.792,-0.55],
      [3.211,-3.648,-0.55],
      [-0.642,-4.723,-0.55],
      [-0.683,-4.785,-0.55],
      [1.392,-4.155,-0.55],
      [-1.164,4.237,-0.55],
      [-1.164,4.237,9.364],
      [-3.211,3.622,4.741],
      [0.683,4.792,5.103],
      [-0.683,-4.785,4.776],
      [-0.642,-4.723,4.9],
      [3.211,-3.648,5.294],
      [1.392,-4.155,9.466],
    ],
    faces: [
      [3,4,0],
      [5,1,2],
      [6,3,0],
      [1,5,6],
      [3,6,5],
      [0,8,6],
      [7,6,8],
      [6,7,9],
      [9,1,6],
      [8,0,4],
      [4,10,8],
      [3,11,10],
      [10,4,3],
      [1,9,2],
      [12,2,9],
      [12,5,2],
      [5,12,13],
      [11,3,5],
      [5,13,11],
      [9,7,12],
      [13,12,7],
      [8,13,7],
      [11,8,10],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.684,-4.796],[3.211,-3.659]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,5.76,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.4,
    sill: true,
    ledge: 3.87,
    top: {"center":2.03,"width":2.98,"peak":9.17,"eave":6.25,"form":"tuit","depth":0.17},
  },
  {
    line: [[0.683,4.781],[-3.212,3.61]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.24,0.72],[4.32,5.59,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-74-amsterdam",
  name: "Boomstraat 74 (Amsterdam)",
  description: "Boomstraat 74 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00109/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
