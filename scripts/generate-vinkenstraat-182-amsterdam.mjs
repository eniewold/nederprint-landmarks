// Vinkenstraat 182 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172836",
  origin: [120760.62,488558.73],
  groundHeight: 44.038,
  groundSamplePoints: [[-3.652,-3.934],[-4.629,-2.994],[-2.674,-4.874],[-4.379,-4.691]],
  groundNapM: 1.048,
  parts: [
  {
    vertices: [
      [-0.76,-4.837,-0.55],
      [-4.67,-1.078,-0.55],
      [0.99,4.833,-0.55],
      [4.565,1.195,-0.55],
      [2.797,2.994,-0.55],
      [-2.762,-2.912,-0.55],
      [4.565,1.195,10.585],
      [2.797,2.994,14.564],
      [-4.67,-1.078,10.329],
      [-2.762,-2.912,14.617],
      [-0.76,-4.837,10.231],
      [0.99,4.833,10.392],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.671,-1.081],[-0.761,-4.841]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.35,2.77,0.586],[4.3,5.86,0.58],[6.76,8.32,0.58],[9.22,10.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.14,
    sill: true,
    ledge: 3.46,
    top: {"center":2.71,"width":4.34,"peak":17.22,"eave":10.99,"form":"hals","depth":0.17},
  },
  {
    line: [[4.563,1.191],[0.99,4.829]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.16,0.554],[5.24,7.55,0.554],[8.45,10.76,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-182-amsterdam",
  name: "Vinkenstraat 182 (Amsterdam)",
  description: "Vinkenstraat 182 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00422/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
