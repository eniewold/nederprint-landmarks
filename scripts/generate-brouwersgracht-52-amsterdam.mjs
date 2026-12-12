// Brouwersgracht 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175129",
  origin: [121312.3,488059.21],
  groundHeight: 44.234,
  groundSamplePoints: [[-2.932,-7.364],[-1.929,-7.748],[-3.934,-6.98],[-2.556,-6.384]],
  groundNapM: 1.244,
  parts: [
  {
    vertices: [
      [-0.066,-5.896,-0.55],
      [-4.077,-4.361,-0.55],
      [0.438,6.255,-0.55],
      [3.908,4.224,-0.55],
      [3.733,3.78,-0.55],
      [-0.119,4.945,-0.55],
      [-2.027,-5.145,-0.55],
      [0.438,6.255,6.626],
      [-0.119,4.945,6.895],
      [1.762,4.376,14.251],
      [1.762,4.376,6.77],
      [-0.119,4.945,10.666],
      [-2.027,-5.145,14.283],
      [-0.066,-5.896,10.487],
      [-4.077,-4.361,10.266],
      [3.908,4.224,6.55],
      [3.733,3.78,6.64],
      [3.733,3.78,10.542],
    ],
    faces: [
      [5,2,3],
      [4,0,6],
      [6,1,5],
      [5,3,4],
      [4,6,5],
      [7,2,5],
      [5,8,7],
      [8,11,10],
      [9,10,11],
      [13,6,0],
      [6,13,12],
      [8,5,1],
      [8,14,11],
      [14,8,1],
      [2,7,15],
      [15,3,2],
      [3,15,4],
      [16,4,15],
      [16,17,13],
      [0,4,16],
      [16,13,0],
      [14,1,6],
      [6,12,14],
      [10,9,17],
      [17,16,10],
      [7,8,10],
      [16,15,10],
      [7,10,15],
      [14,12,9],
      [9,11,14],
      [12,13,17],
      [17,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.078,-4.355],[-0.068,-5.891]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.16,0.72],[5.24,7.55,0.58],[8.45,10.76,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.4,
    sill: true,
    ledge: 4.68,
    top: {"center":2.15,"width":3.21,"peak":15.43,"eave":11.25,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-52-amsterdam",
  name: "Brouwersgracht 52",
  description: "De gevel aan de waterzijde is circa 4,29 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01259/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
