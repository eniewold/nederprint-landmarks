// Achtergracht 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183047",
  origin: [121977.72,486038.98],
  groundHeight: 43.669,
  groundSamplePoints: [[-1.156,3.881],[-0.207,4.177],[-2.105,3.586],[-1.468,4.884]],
  groundNapM: 0.679,
  parts: [
  {
    vertices: [
      [-2.653,2.002,-0.55],
      [1.144,3.186,-0.55],
      [2.66,-2.019,-0.55],
      [-1.149,-3.163,-0.55],
      [0.876,-2.554,-0.55],
      [-0.689,2.614,-0.55],
      [-0.689,2.614,12.801],
      [-2.653,2.002,9.787],
      [1.144,3.186,9.78],
      [2.66,-2.019,9.833],
      [-1.149,-3.163,9.665],
      [0.876,-2.554,12.763],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [10,0,3],
      [0,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [7,11,6],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.144,3.184],[-2.652,2.001]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.83,0.72],[4.91,6.96,0.58],[7.86,9.91,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.55,
    sill: true,
    ledge: 4.35,
    top: {"center":1.99,"width":2.9,"peak":13.82,"eave":10.4,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "achtergracht-32-amsterdam",
  name: "Achtergracht 32",
  description: "De gevel aan de waterzijde is circa 3,98 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00083/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
