// Lauriergracht 122 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168983",
  origin: [120371.41,487142.97],
  groundHeight: 43.36,
  groundSamplePoints: [[3.427,-8.296],[2.408,-8.718],[4.445,-7.874],[3.829,-9.266]],
  groundNapM: 0.37,
  parts: [
  {
    vertices: [
      [-4.948,6.197,-0.55],
      [-0.874,7.884,-0.55],
      [4.947,-6.216,-0.55],
      [0.873,-7.905,-0.55],
      [-3.051,6.983,-0.55],
      [2.682,-7.155,-0.55],
      [-0.874,7.884,11.255],
      [-3.051,6.983,14.96],
      [4.947,-6.216,11.036],
      [-4.948,6.197,11.68],
      [0.873,-7.905,11.765],
      [2.682,-7.155,14.892],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [9,11,7],
      [11,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.873,-7.893],[4.947,-6.205]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.36,0.72],[4.44,6.31,0.58],[7.21,9.07,0.58],[9.97,11.83,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.47,
    sill: true,
    ledge: 3.88,
    top: {"center":2.2,"width":3.33,"peak":16.09,"eave":12.32,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-122-amsterdam",
  name: "Lauriergracht 122",
  description: "De gevel aan de waterzijde is circa 4,41 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01345/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
