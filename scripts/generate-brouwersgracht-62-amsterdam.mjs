// Brouwersgracht 62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179579",
  origin: [121279.71,488072.83],
  groundHeight: 44.687,
  groundSamplePoints: [[-2.749,-7.495],[-4.099,-6.96],[-1.4,-8.029],[-3.136,-8.471]],
  groundNapM: 1.697,
  parts: [
  {
    vertices: [
      [-4.949,-5.176,-0.55],
      [-3.993,-2.166,-0.55],
      [-0.53,7.244,-0.55],
      [5.102,5.091,-0.55],
      [0.449,-7.315,-0.55],
      [2.284,6.169,-0.55],
      [-2.198,-6.266,-0.55],
      [-3.993,-2.166,8.34],
      [-4.949,-5.176,8.545],
      [-2.198,-6.266,13.534],
      [-0.53,7.244,8.448],
      [2.284,6.169,13.526],
      [0.449,-7.315,8.288],
      [5.102,5.091,7.963],
    ],
    faces: [
      [5,1,2],
      [4,1,3],
      [1,4,6],
      [1,6,0],
      [3,1,5],
      [7,1,0],
      [0,8,7],
      [8,0,6],
      [6,9,8],
      [7,2,1],
      [2,7,10],
      [2,10,5],
      [11,5,10],
      [3,13,4],
      [12,4,13],
      [12,6,4],
      [6,12,9],
      [5,11,13],
      [13,3,5],
      [7,11,10],
      [9,7,8],
      [7,9,11],
      [12,13,9],
      [11,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.951,-5.17],[0.447,-7.309]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.2,0.72],[4.39,6.21,0.65],[7.22,9.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.4,
    sill: false,
    ledge: 3.44,
    top: {"center":2.9,"width":4.73,"peak":15.22,"eave":9.25,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-62-amsterdam",
  name: "Brouwersgracht 62",
  description: "De gevel aan de waterzijde is circa 5,81 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01266/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
