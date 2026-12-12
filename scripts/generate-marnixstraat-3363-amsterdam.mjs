// Marnixstraat 33–63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172597",
  origin: [120597.82,488410.52],
  groundHeight: 43.142,
  groundSamplePoints: [[6.546,-2.596],[5.238,-5.912],[7.854,0.719],[7.522,-2.982]],
  groundNapM: 0.152,
  parts: [
  {
    vertices: [
      [7.906,4.533,-0.55],
      [2.675,-8.728,-0.55],
      [-7.875,-4.532,-0.55],
      [-7.845,-4.461,-0.55],
      [-2.696,8.709,-0.55],
      [2.675,-8.728,16.195],
      [7.906,4.533,16.209],
      [-2.696,8.709,16.385],
      [-7.845,-4.461,16.37],
      [-7.875,-4.532,16.37],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [4,7,6],
      [6,0,4],
      [8,4,3],
      [4,8,7],
      [8,3,2],
      [2,9,8],
      [5,2,1],
      [2,5,9],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.674,-8.732],[7.906,4.53]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.07,0.72],[4.26,6.32,0.65],[7.33,9.39,0.65],[10.4,12.46,0.65],[13.47,15.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.17,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-3363-amsterdam",
  name: "Marnixstraat 33–63",
  description: "De gevel aan de waterzijde is circa 14,26 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_001392/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
