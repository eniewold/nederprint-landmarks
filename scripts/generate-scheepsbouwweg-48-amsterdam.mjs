// Scheepsbouwweg 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254504",
  origin: [121833.03,491036.54],
  groundHeight: 43.382,
  groundSamplePoints: [[-5.058,3.192],[-6.07,3.469]],
  groundNapM: 0.392,
  parts: [
  {
    vertices: [
      [-2.922,4.423,-0.55],
      [5.129,2.217,-0.55],
      [3.304,-4.487,-0.55],
      [-5.13,-2.173,-0.55],
      [-4.986,-1.646,-0.55],
      [-4.664,-1.75,-0.55],
      [3.304,-4.487,10.352],
      [5.129,2.217,10.301],
      [-4.664,-1.75,10.321],
      [-4.986,-1.646,10.32],
      [-2.922,4.423,5.435],
      [-5.13,-2.173,10.324],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,2],
      [6,2,7],
      [4,9,5],
      [8,5,9],
      [10,0,5],
      [5,8,10],
      [11,3,2],
      [2,6,11],
      [9,4,3],
      [3,11,9],
      [0,10,1],
      [7,1,10],
      [11,6,8],
      [8,9,11],
      [7,10,8],
      [7,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.128,2.201],[-3.297,4.51]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,5.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.51,
    sill: false,
    ledge: 3.5,
    top: {"center":4.37,"width":7.66,"peak":10.31,"eave":6.36,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.131,-2.189],[3.303,-4.502]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.22,0.65],[4.41,6.52,0.65],[7.53,9.65,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-48-amsterdam",
  name: "Scheepsbouwweg 48",
  description: "De gevel aan de waterzijde is circa 8,74 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01399/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
