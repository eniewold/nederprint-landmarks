// Marnixstraat 301 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169800",
  origin: [120229.59,487485.85],
  groundHeight: 43.189,
  groundSamplePoints: [[7.858,-2.13],[7.503,-3.169],[8.213,-1.092],[8.852,-2.47]],
  groundNapM: 0.199,
  parts: [
  {
    vertices: [
      [-5.727,3.751,-0.55],
      [7.294,0.374,-0.55],
      [5.875,-3.78,-0.55],
      [-7.363,-0.388,-0.55],
      [-2.629,-1.602,-0.55],
      [-0.458,2.384,-0.55],
      [-0.458,2.384,17.134],
      [-5.727,3.751,16.492],
      [7.294,0.374,16.514],
      [-0.458,2.384,17.337],
      [-1.325,1.162,17.11],
      [-1.325,1.162,17.388],
      [5.875,-3.78,16.535],
      [-7.363,-0.388,16.55],
      [-2.629,-1.602,17.126],
      [-2.629,-1.602,17.437],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [6,9,8],
      [1,5,8],
      [6,8,5],
      [9,6,10],
      [10,11,9],
      [1,8,2],
      [12,2,8],
      [7,0,3],
      [3,13,7],
      [13,3,4],
      [4,14,13],
      [12,4,2],
      [14,12,15],
      [4,12,14],
      [11,10,14],
      [14,15,11],
      [7,13,14],
      [10,6,7],
      [7,14,10],
      [8,9,12],
      [15,12,11],
      [11,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.871,-3.771],[7.29,0.383]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.62,0.72],[4.7,6.83,0.58],[7.73,9.85,0.58],[10.75,12.87,0.58],[13.77,15.89,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.53,
    sill: true,
    ledge: 4.14,
  },
  {
    line: [[-5.732,3.76],[-7.368,-0.379]],
    margin: 0.36,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.62,0.58],[4.7,6.82,0.58],[7.72,9.84,0.58],[10.74,12.87,0.58],[13.77,15.89,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-301-amsterdam",
  name: "Marnixstraat 301",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000472/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
