// Pand 12176231 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176231",
  origin: [121175.82,486243.67],
  groundHeight: 44.686,
  groundSamplePoints: [[1.239,5.618],[2.273,5.393],[0.205,5.843],[1.462,6.644]],
  groundNapM: 1.696,
  parts: [
  {
    vertices: [
      [-1.116,4.761,-0.55],
      [3.02,3.862,-0.55],
      [1.108,-4.741,-0.55],
      [-3.022,-3.818,-0.55],
      [-1.22,-4.223,-0.55],
      [0.903,4.323,-0.55],
      [0.903,4.323,9.608],
      [-1.116,4.761,6.469],
      [3.02,3.862,6.646],
      [-3.022,-3.818,7.206],
      [-1.22,-4.223,10.013],
      [1.108,-4.741,6.753],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.02,3.849],[-1.116,4.749]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.93,0.72],[5.01,6.68,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.023,-3.832],[1.108,-4.754]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.26,0.72],[5.34,7.29,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176231-amsterdam",
  name: "Pand 12176231 (Amsterdam)",
  description: "Pand 12176231 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0000_002413/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
