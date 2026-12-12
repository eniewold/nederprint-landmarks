// Scheepstimmermanstraat 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107432",
  origin: [125064.04,487211.1],
  groundHeight: 44.505,
  groundSamplePoints: [[4.537,-3.263],[-3.145,-4.617]],
  groundNapM: 1.515,
  parts: [
  {
    vertices: [
      [3.903,-7.444,-0.55],
      [-1.121,-8.33,-0.55],
      [-3.897,7.429,-0.55],
      [1.125,8.315,-0.55],
      [3.222,-3.585,-0.55],
      [-0.766,-8.267,-0.55],
      [1.125,8.315,9.787],
      [-3.897,7.429,9.797],
      [-1.121,-8.33,9.805],
      [-0.766,-8.267,7.241],
      [-0.766,-8.267,9.804],
      [-1.427,-4.346,7.288],
      [-1.427,-4.346,9.802],
      [3.222,-3.585,9.793],
      [3.222,-3.585,7.238],
      [3.903,-7.444,7.192],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [4,1,2],
      [1,4,5],
      [2,7,6],
      [6,3,2],
      [9,1,5],
      [9,10,8],
      [1,9,8],
      [11,12,10],
      [10,9,11],
      [7,2,1],
      [1,8,7],
      [3,6,14],
      [14,4,3],
      [13,14,6],
      [4,14,15],
      [15,0,4],
      [15,5,0],
      [5,15,9],
      [13,11,14],
      [11,13,12],
      [8,10,12],
      [13,6,12],
      [7,8,12],
      [7,12,6],
      [9,15,14],
      [14,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.121,-8.322],[3.902,-7.437]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.17,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-14-amsterdam",
  name: "Scheepstimmermanstraat 14",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001501/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
