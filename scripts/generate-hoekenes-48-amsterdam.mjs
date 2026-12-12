// Hoekenes 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012113459",
  origin: [115090.31,485386.22],
  groundHeight: 42.452,
  groundSamplePoints: [[-6.597,-4.134],[-6.751,-3.65],[-6.443,-4.618],[-7.597,-4.453]],
  groundNapM: -0.538,
  parts: [
  {
    vertices: [
      [5.478,-1.357,-0.55],
      [-3.951,-4.37,-0.55],
      [-4.244,-0.925,-0.55],
      [-4.125,-0.887,-0.55],
      [-4.953,1.68,-0.55],
      [4.09,4.628,-0.55],
      [4.925,2.016,-0.55],
      [4.449,1.865,-0.55],
      [4.449,1.865,5.626],
      [4.925,2.016,5.625],
      [4.09,4.628,5.629],
      [5.478,-1.357,5.621],
      [-4.953,1.68,5.648],
      [-4.125,-0.887,5.644],
      [-4.244,-0.925,5.645],
      [-3.951,-4.37,5.641],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [5,6,7],
      [1,3,0],
      [4,7,3],
      [7,0,3],
      [9,7,6],
      [7,9,8],
      [5,10,9],
      [9,6,5],
      [7,8,11],
      [11,0,7],
      [4,12,10],
      [10,5,4],
      [13,4,3],
      [4,13,12],
      [15,2,1],
      [2,15,14],
      [2,14,13],
      [13,3,2],
      [11,1,0],
      [1,11,15],
      [13,14,15],
      [10,12,8],
      [8,9,10],
      [15,11,13],
      [13,8,12],
      [8,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.954,1.692],[-4.126,-0.874]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.53,0.72],[3.72,4.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-48-amsterdam",
  name: "Hoekenes 48",
  description: "De gevel aan de waterzijde is circa 2,7 m breed. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000309/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
