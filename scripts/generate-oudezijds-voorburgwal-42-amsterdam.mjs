// Oudezijds Voorburgwal 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178017",
  origin: [121771.94,487576.05],
  groundHeight: 43.903,
  groundSamplePoints: [[7.614,-4.534],[8.319,-3.405],[6.909,-5.662],[8.505,-5.09]],
  groundNapM: 0.913,
  parts: [
  {
    vertices: [
      [-5.37,6.102,-0.55],
      [7.88,-1.558,-0.55],
      [5.12,-6.008,-0.55],
      [5.06,-6.072,-0.55],
      [-5.734,0.358,-0.55],
      [-7.762,1.965,-0.55],
      [6.626,-3.578,-0.55],
      [-6.317,4.465,-0.55],
      [-5.734,0.358,14.722],
      [5.06,-6.072,15.363],
      [5.12,-6.008,15.496],
      [-7.762,1.965,15.11],
      [-6.317,4.465,19.487],
      [7.88,-1.558,16.22],
      [-5.37,6.102,16.613],
      [6.626,-3.578,19.834],
    ],
    faces: [
      [4,2,3],
      [7,4,5],
      [4,0,1],
      [4,1,6],
      [2,4,6],
      [0,4,7],
      [8,4,3],
      [3,9,8],
      [2,10,9],
      [9,3,2],
      [8,5,4],
      [5,8,11],
      [11,7,5],
      [7,11,12],
      [0,14,13],
      [13,1,0],
      [14,0,7],
      [7,12,14],
      [6,15,10],
      [10,2,6],
      [1,13,6],
      [15,6,13],
      [8,12,11],
      [12,8,9],
      [12,10,15],
      [10,12,9],
      [13,14,15],
      [12,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.059,-6.076],[7.879,-1.561]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.75,3.25,0.72],[4.38,6.1,0.58],[7.0,8.71,0.58],[9.61,11.32,0.58],[12.22,13.93,0.58],[14.83,16.55,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.91,
    sill: true,
    ledge: 3.54,
    top: {"center":2.66,"width":4.24,"peak":23.24,"eave":16.76,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-42-amsterdam",
  name: "Oudezijds Voorburgwal 42",
  description: "De gevel aan de waterzijde is circa 5,32 m breed met halsgevel. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01991/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
