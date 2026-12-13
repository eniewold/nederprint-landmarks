// Noorderkerkstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176954",
  origin: [120863.4,488129.14],
  groundHeight: 43.717,
  groundSamplePoints: [[-5.717,-1.589],[-5.995,-0.587],[-5.44,-2.591],[-6.729,-1.869]],
  groundNapM: 0.727,
  parts: [
  {
    vertices: [
      [-4.304,-1.236,-0.55],
      [-4.52,-0.844,-0.55],
      [-4.971,0.788,-0.55],
      [3.971,3.26,-0.55],
      [4.855,-0.808,-0.55],
      [-3.861,-3.22,-0.55],
      [-4.403,-1.264,-0.55],
      [4.387,1.346,-0.55],
      [-3.861,-3.22,6.843],
      [4.855,-0.808,6.514],
      [4.387,1.346,10.174],
      [3.971,3.26,7.019],
      [-4.971,0.788,6.781],
      [-4.52,-0.844,9.514],
      [-4.403,-1.264,10.22],
      [-4.304,-1.236,10.22],
    ],
    faces: [
      [0,1,2],
      [2,3,7],
      [0,4,5],
      [5,6,0],
      [0,2,7],
      [4,0,7],
      [9,5,4],
      [5,9,8],
      [7,10,9],
      [9,4,7],
      [2,12,3],
      [11,3,12],
      [12,2,1],
      [1,13,12],
      [3,11,7],
      [10,7,11],
      [8,6,5],
      [6,8,14],
      [6,14,15],
      [15,0,6],
      [13,1,0],
      [0,15,13],
      [15,14,8],
      [8,9,10],
      [10,15,8],
      [11,12,13],
      [15,10,11],
      [11,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.856,-0.821],[3.864,3.223]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.63,0.72],[4.82,7.16,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.8,
    sill: false,
    ledge: 4.15,
    top: {"center":2.08,"width":3.08,"peak":10.19,"eave":7.65,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.971,0.776],[-3.861,-3.233]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.54,0.72],[4.73,7.0,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderkerkstraat-12-amsterdam",
  name: "Noorderkerkstraat 12 (Amsterdam)",
  description: "Noorderkerkstraat 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00541/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003889?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
