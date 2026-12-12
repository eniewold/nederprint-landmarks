// Scheepsbouwweg 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254508",
  origin: [121852.53,491106.57],
  groundHeight: 43.242,
  groundSamplePoints: [[-5.05,3.193],[-6.062,3.473]],
  groundNapM: 0.252,
  parts: [
  {
    vertices: [
      [-3.287,4.522,-0.55],
      [5.129,2.211,-0.55],
      [3.304,-4.499,-0.55],
      [-5.136,-2.168,-0.55],
      [3.304,-4.499,10.517],
      [5.129,2.211,10.406],
      [-5.136,-2.168,4.886],
      [-3.287,4.522,3.905],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.129,2.196],[-3.287,4.506]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.29,0.72],[3.38,4.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.12,
    sill: false,
    ledge: 2.81,
    top: {"center":4.36,"width":7.65,"peak":10.09,"eave":4.97,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.136,-2.184],[3.303,-4.514]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.63,0.65],[3.82,5.17,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-56-amsterdam",
  name: "Scheepsbouwweg 56",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01414/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
