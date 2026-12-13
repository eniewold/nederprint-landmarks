// Driekoningenstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167639",
  origin: [120996.25,487452.21],
  groundHeight: 43.678,
  groundSamplePoints: [[1.363,7.03],[0.278,7.238],[2.448,6.823],[1.56,8.062]],
  groundNapM: 0.688,
  parts: [
  {
    vertices: [
      [-1.06,6.128,-0.55],
      [3.28,5.298,-0.55],
      [1.06,-6.117,-0.55],
      [-3.278,-5.274,-0.55],
      [1.179,5.7,-0.55],
      [-0.897,-5.738,-0.55],
      [1.179,5.7,14.319],
      [-1.06,6.128,10.958],
      [3.28,5.298,11.246],
      [-3.278,-5.274,10.822],
      [-0.897,-5.738,14.398],
      [1.06,-6.117,11.534],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.279,5.289],[-1.061,6.12]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.34,0.72],[5.42,7.92,0.58],[8.82,11.32,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.96,
    sill: true,
    ledge: 4.86,
    top: {"center":2.21,"width":3.34,"peak":14.35,"eave":11.81,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.279,-5.282],[1.059,-6.126]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.27,0.72],[4.35,6.14,0.58],[7.04,8.84,0.58],[9.74,11.53,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "driekoningenstraat-15-amsterdam",
  name: "Driekoningenstraat 15 (Amsterdam)",
  description: "Driekoningenstraat 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002936/pano_0004_000022/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003310?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
