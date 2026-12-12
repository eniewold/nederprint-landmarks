// Geldersekade 78 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182379",
  origin: [121891.07,487517.99],
  groundHeight: 44.573,
  groundSamplePoints: [[5.667,-3.103],[6.013,-2.066],[5.321,-4.141],[6.663,-3.436]],
  groundNapM: 1.583,
  parts: [
  {
    vertices: [
      [-5.368,0.824,-0.55],
      [-3.34,4.607,-0.55],
      [5.078,-0.597,-0.55],
      [3.694,-4.748,-0.55],
      [-3.867,-0.098,-0.55],
      [-1.825,3.67,-0.55],
      [4.494,-2.349,-0.55],
      [-5.368,0.824,6.223],
      [-3.867,-0.098,6.356],
      [-2.798,1.874,14.093],
      [-2.798,1.874,6.441],
      [-3.867,-0.098,10.389],
      [3.694,-4.748,10.058],
      [-1.825,3.67,10.712],
      [-1.825,3.67,6.519],
      [-3.34,4.607,6.385],
      [4.494,-2.349,14.148],
      [5.078,-0.597,11.152],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [7,0,4],
      [4,8,7],
      [11,10,8],
      [10,11,9],
      [8,4,3],
      [8,12,11],
      [12,8,3],
      [13,14,10],
      [10,9,13],
      [1,15,5],
      [14,5,15],
      [7,1,0],
      [1,7,15],
      [6,16,12],
      [12,3,6],
      [2,17,6],
      [16,6,17],
      [14,13,17],
      [2,5,14],
      [14,17,2],
      [10,14,15],
      [7,8,10],
      [10,15,7],
      [12,9,11],
      [9,12,16],
      [9,16,13],
      [17,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.694,-4.751],[5.079,-0.601]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.17,0.72],[5.25,7.57,0.58],[8.47,10.8,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.44,
    sill: true,
    ledge: 4.69,
    top: {"center":2.19,"width":3.3,"peak":17.44,"eave":11.29,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-78-amsterdam",
  name: "Geldersekade 78",
  description: "De gevel aan de waterzijde is circa 4,38 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00490/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
