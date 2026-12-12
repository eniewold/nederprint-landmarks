// Amstel 180 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182494",
  origin: [121780.01,486644.17],
  groundHeight: 43.603,
  groundSamplePoints: [[1.976,4.719],[0.764,5.409],[3.188,4.028],[2.496,5.631]],
  groundNapM: 0.613,
  parts: [
  {
    vertices: [
      [-1.172,4.737,-0.55],
      [-1.098,4.697,-0.55],
      [-1.045,4.874,-0.55],
      [3.734,2.153,-0.55],
      [1.16,-4.537,-0.55],
      [-3.644,-2.876,-0.55],
      [-1.202,-3.72,-0.55],
      [1.286,3.547,-0.55],
      [-1.202,-3.72,13.779],
      [1.16,-4.537,9.226],
      [3.734,2.153,8.827],
      [1.286,3.547,13.875],
      [-3.644,-2.876,9.066],
      [-1.172,4.737,8.936],
      [-1.045,4.874,9.077],
      [-1.098,4.697,9.087],
    ],
    faces: [
      [3,4,6],
      [1,5,0],
      [1,2,7],
      [7,3,6],
      [7,5,1],
      [5,7,6],
      [9,6,4],
      [6,9,8],
      [7,11,10],
      [10,3,7],
      [12,5,6],
      [6,8,12],
      [3,10,4],
      [9,4,10],
      [13,0,5],
      [5,12,13],
      [2,14,7],
      [11,7,14],
      [14,2,1],
      [1,15,14],
      [0,13,1],
      [15,1,13],
      [11,8,10],
      [9,10,8],
      [15,13,12],
      [12,8,11],
      [11,14,15],
      [15,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.732,2.165],[-1.116,4.926]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.83,0.72],[4.91,6.78,0.58],[7.68,9.54,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.9,
    sill: true,
    ledge: 4.07,
    top: {"center":2.79,"width":4.5,"peak":14.88,"eave":9.75,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-180-amsterdam",
  name: "Amstel 180",
  description: "De gevel aan de waterzijde is circa 5,58 m breed met halsgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01132/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
