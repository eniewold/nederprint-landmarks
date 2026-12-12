// Singel 524 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168477",
  origin: [121232.74,486647.02],
  groundHeight: 43.408,
  groundSamplePoints: [[1.387,6.367],[2.47,6.146],[0.304,6.588],[1.597,7.395]],
  groundNapM: 0.418,
  parts: [
  {
    vertices: [
      [-1.048,5.492,-0.55],
      [3.284,4.606,-0.55],
      [1.058,-5.474,-0.55],
      [-3.275,-4.589,-0.55],
      [-2.932,-3.038,-0.55],
      [1.525,4.966,-0.55],
      [-0.751,-5.104,-0.55],
      [1.525,4.966,17.84],
      [-1.048,5.492,13.093],
      [3.284,4.606,13.324],
      [-0.411,-3.6,17.934],
      [-0.411,-3.6,13.012],
      [-0.751,-5.104,13.073],
      [-0.751,-5.104,17.951],
      [1.058,-5.474,13.309],
      [-2.932,-3.038,12.836],
      [-3.275,-4.589,12.898],
      [-2.932,-3.038,13.263],
    ],
    faces: [
      [4,0,5],
      [4,1,2],
      [6,3,4],
      [1,4,5],
      [2,6,4],
      [0,8,5],
      [7,5,8],
      [5,7,9],
      [9,1,5],
      [10,11,12],
      [12,13,10],
      [12,6,2],
      [12,14,13],
      [14,12,2],
      [1,9,14],
      [14,2,1],
      [15,4,3],
      [3,16,15],
      [16,3,6],
      [6,12,16],
      [15,0,4],
      [15,17,8],
      [0,15,8],
      [17,15,11],
      [11,10,17],
      [14,9,10],
      [10,13,14],
      [7,10,9],
      [17,10,7],
      [7,8,17],
      [16,12,15],
      [11,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.283,4.602],[-1.049,5.486]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.41,0.72],[4.49,6.25,0.58],[7.15,8.9,0.58],[9.8,11.56,0.58],[12.46,14.22,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.58,
    sill: true,
    ledge: 3.65,
    top: {"center":2.21,"width":3.34,"peak":19.09,"eave":14.43,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-524-amsterdam",
  name: "Singel 524",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met halsgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01507/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
