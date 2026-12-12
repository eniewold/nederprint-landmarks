// Scheepsbouwweg 183 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249197",
  origin: [121835.34,491209.58],
  groundHeight: 44.189,
  groundSamplePoints: [[8.891,-2.474],[9.186,-1.413],[8.596,-3.534],[7.879,-2.193]],
  groundNapM: 1.199,
  parts: [
  {
    vertices: [
      [5.989,-3.936,-0.55],
      [-7.144,-0.308,-0.55],
      [-5.959,3.981,-0.55],
      [7.168,0.305,-0.55],
      [-3.577,3.314,-0.55],
      [-4.444,-1.054,-0.55],
      [7.168,0.305,6.964],
      [-3.577,3.314,3.575],
      [-3.577,3.314,6.841],
      [-3.506,2.099,3.564],
      [-3.506,2.099,6.864],
      [5.989,-3.936,7.037],
      [-5.959,3.981,3.626],
      [-7.144,-0.308,3.614],
      [-4.444,-1.054,3.556],
      [-4.444,-1.054,6.918],
    ],
    faces: [
      [5,4,3],
      [3,0,5],
      [4,1,2],
      [1,4,5],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [3,6,0],
      [11,0,6],
      [13,2,1],
      [2,13,12],
      [10,9,14],
      [14,15,10],
      [14,5,0],
      [14,11,15],
      [11,14,0],
      [14,1,5],
      [1,14,13],
      [2,12,7],
      [7,4,2],
      [6,8,10],
      [15,11,10],
      [6,10,11],
      [14,9,13],
      [12,13,9],
      [7,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.989,-3.952],[7.168,0.29]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.94,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-183-amsterdam",
  name: "Scheepsbouwweg 183",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00377/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
