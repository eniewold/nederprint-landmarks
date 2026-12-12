// Korte Prinsengracht 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167541",
  origin: [121149.19,488327.06],
  groundHeight: 44.77,
  groundSamplePoints: [[-4.754,3.998],[-4.163,5.039],[-5.344,2.956],[-5.667,4.516]],
  groundNapM: 1.78,
  parts: [
  {
    vertices: [
      [-4.759,1.243,-0.55],
      [-2.397,5.407,-0.55],
      [5.008,-1.568,-0.55],
      [2.079,-5.197,-0.55],
      [-3.556,3.363,-0.55],
      [3.652,-3.249,-0.55],
      [-2.397,5.407,11.286],
      [-3.556,3.363,14.982],
      [5.008,-1.568,11.569],
      [-4.759,1.243,11.032],
      [2.079,-5.197,10.888],
      [3.652,-3.249,15.046],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [6,1,4],
      [4,7,6],
      [1,6,2],
      [8,2,6],
      [10,0,3],
      [0,10,9],
      [5,11,10],
      [10,3,5],
      [9,4,0],
      [4,9,7],
      [2,8,5],
      [11,5,8],
      [10,7,9],
      [7,10,11],
      [6,7,11],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.398,5.414],[-4.761,1.249]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.37,0.72],[5.45,7.98,0.58],[8.88,11.4,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.04,
    sill: true,
    ledge: 4.89,
    top: {"center":2.39,"width":3.71,"peak":18.22,"eave":11.89,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-prinsengracht-9-amsterdam",
  name: "Korte Prinsengracht 9",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00347/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
