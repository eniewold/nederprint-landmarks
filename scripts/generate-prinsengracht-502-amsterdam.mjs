// Prinsengracht 502 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172388",
  origin: [120839.37,486337.28],
  groundHeight: 43.808,
  groundSamplePoints: [[4.696,4.282],[3.76,5.326],[5.632,3.238],[5.478,4.983]],
  groundNapM: 0.818,
  parts: [
  {
    vertices: [
      [1.819,5.462,-0.55],
      [5.616,1.334,-0.55],
      [-1.793,-5.491,-0.55],
      [-5.634,-1.323,-0.55],
      [-3.844,-3.265,-0.55],
      [3.513,3.621,-0.55],
      [4.742,2.285,-0.55],
      [-3.02,-4.16,-0.55],
      [3.513,3.621,13.171],
      [1.819,5.462,9.489],
      [5.616,1.334,10.537],
      [4.742,2.285,10.523],
      [-1.793,-5.491,10.427],
      [-5.634,-1.323,9.222],
      [-3.02,-4.16,10.408],
      [-1.43,-1.658,12.431],
      [-1.43,-1.658,10.432],
      [-0.147,-2.318,10.451],
      [-3.02,-4.16,11.334],
      [-3.844,-3.265,13.108],
    ],
    faces: [
      [5,3,0],
      [2,6,1],
      [6,2,7],
      [3,5,4],
      [6,7,5],
      [4,5,7],
      [0,9,5],
      [8,5,9],
      [6,11,1],
      [10,1,11],
      [5,8,11],
      [11,6,5],
      [12,2,1],
      [1,10,12],
      [3,13,0],
      [9,0,13],
      [14,7,2],
      [2,12,14],
      [15,16,17],
      [16,15,18],
      [18,14,16],
      [14,4,7],
      [14,18,19],
      [4,14,19],
      [13,3,4],
      [4,19,13],
      [10,11,17],
      [14,12,17],
      [17,16,14],
      [10,17,12],
      [9,13,19],
      [19,8,9],
      [19,18,15],
      [8,17,11],
      [8,19,15],
      [17,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.563,1.293],[1.819,5.469]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.01,0.72],[4.08,5.48,0.58],[6.4,7.81,0.58],[8.71,10.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.48,
    sill: true,
    ledge: 3.25,
    top: {"center":2.8,"width":4.53,"peak":15.33,"eave":10.33,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-502-amsterdam",
  name: "Prinsengracht 502",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02468/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
