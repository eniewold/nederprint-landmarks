// Cromme Camp 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012084079",
  origin: [115084.12,485963.17],
  groundHeight: 42.204,
  groundSamplePoints: [[1.458,-4.472],[2.996,-3.978],[-0.081,-4.966],[1.779,-5.472]],
  groundNapM: -0.786,
  courts: 0,
  parts: [
  {
    vertices: [
      [4.122,-2.192,-0.55],
      [-2.031,-4.169,-0.55],
      [-4.111,2.211,-0.55],
      [2.022,4.181,-0.55],
      [3.083,0.962,-0.55],
      [-3.06,-1.014,-0.55],
      [3.083,0.962,5.18],
      [2.022,4.181,2.923],
      [-3.06,-1.014,5.171],
      [-2.031,-4.169,2.914],
      [-4.111,2.211,2.912],
      [4.122,-2.192,2.921],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.032,-4.175],[4.122,-2.199]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cromme-camp-19-amsterdam",
  name: "Cromme Camp 19",
  description: "De gevel aan de waterzijde is circa 6,46 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000377/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
