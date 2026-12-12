// Egelantiersgracht 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174779",
  origin: [120727.96,487728.66],
  groundHeight: 43.267,
  groundSamplePoints: [[-1.426,4.201],[-2.916,3.706],[0.064,4.696],[-1.757,5.197]],
  groundNapM: 0.277,
  parts: [
  {
    vertices: [
      [-3.98,1.937,-0.55],
      [-0.986,2.931,-0.55],
      [-0.947,2.808,-0.55],
      [-0.568,3.07,-0.55],
      [1.98,3.916,-0.55],
      [4.027,-1.81,-0.55],
      [-1.985,-3.96,-0.55],
      [0.891,-2.931,-0.55],
      [1.98,3.916,15.413],
      [-0.568,3.07,19.264],
      [-0.986,2.931,19.897],
      [-3.98,1.937,15.381],
      [-0.947,2.808,19.899],
      [4.027,-1.81,15.175],
      [-1.985,-3.96,15.58],
      [0.891,-2.931,19.951],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [3,5,7],
      [2,6,0],
      [3,7,2],
      [6,2,7],
      [3,9,8],
      [8,4,3],
      [0,11,1],
      [10,1,11],
      [1,10,2],
      [12,2,10],
      [4,8,13],
      [13,5,4],
      [11,0,6],
      [6,14,11],
      [14,6,7],
      [7,15,14],
      [13,7,5],
      [7,13,15],
      [2,12,9],
      [9,3,2],
      [11,12,10],
      [15,11,14],
      [11,15,12],
      [13,8,9],
      [12,15,9],
      [13,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.979,3.909],[-3.981,1.93]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.45,2.99,0.72],[4.03,6.09,0.65],[7.3,9.36,0.65],[10.09,12.14,0.65],[13.15,15.2,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.12,
    sill: false,
    ledge: 3.58,
    top: {"center":3.14,"width":5.2,"peak":20.72,"eave":15.97,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-7-amsterdam",
  name: "Egelantiersgracht 7",
  description: "De gevel aan de waterzijde is circa 6,28 m breed met halsgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01212/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
