// Nassaukade 376 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158622",
  origin: [120345.01,486488.69],
  groundHeight: 43.382,
  groundSamplePoints: [[7.343,2.924],[7.598,1.302],[7.088,4.547],[8.38,3.088]],
  groundNapM: 0.392,
  parts: [
  {
    vertices: [
      [6.35,-0.544,-0.55],
      [-6.429,-6.258,-0.55],
      [-7.127,-4.794,-0.55],
      [-4.85,-3.724,-0.55],
      [-6.689,0.465,-0.55],
      [5.499,5.956,-0.55],
      [5.601,5.986,-0.55],
      [6.521,-0.534,-0.55],
      [-6.429,-6.258,17.829],
      [6.35,-0.544,18.018],
      [-6.689,0.465,17.835],
      [-4.85,-3.724,17.855],
      [5.601,5.986,18.017],
      [5.499,5.956,18.016],
      [-7.127,-4.794,17.821],
      [6.521,-0.534,18.02],
    ],
    faces: [
      [3,1,2],
      [0,4,5],
      [5,6,7],
      [1,3,0],
      [5,7,0],
      [4,0,3],
      [8,1,0],
      [0,9,8],
      [10,4,3],
      [3,11,10],
      [5,13,6],
      [12,6,13],
      [4,10,5],
      [13,5,10],
      [2,14,3],
      [11,3,14],
      [14,2,1],
      [1,8,14],
      [9,0,7],
      [7,15,9],
      [6,12,7],
      [15,7,12],
      [14,8,11],
      [13,10,9],
      [15,12,13],
      [9,11,8],
      [9,15,13],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.52,-0.53],[5.499,5.959]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.99,0.72],[5.07,7.46,0.58],[8.36,10.75,0.58],[11.65,14.04,0.58],[14.94,17.33,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.97,
    sill: true,
    ledge: 4.51,
    top: {"center":3.28,"width":5.49,"peak":20.36,"eave":17.82,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-376-amsterdam",
  name: "Nassaukade 376",
  description: "De gevel aan de waterzijde is circa 6,57 m breed met halsgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_00983/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
